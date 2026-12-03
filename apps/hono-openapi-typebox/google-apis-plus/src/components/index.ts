import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const PlusAclentryResourceSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({ description: 'A descriptive name for this entry. Suitable for display.' }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'The ID of the entry. For entries of type "person" or "circle", this is the ID of the resource. For other types, this property is not set.',
      }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'The type of entry describing to whom access is granted. Possible values are:  \n- "person" - Access to an individual. \n- "circle" - Access to members of a circle. \n- "myCircles" - Access to members of all the person\'s circles. \n- "extendedCircles" - Access to members of all the person\'s circles, plus all of the people in their circles. \n- "domain" - Access to members of the person\'s Google Apps domain. \n- "public" - Access to anyone on the web.',
      }),
    ),
  },
  { ref: 'PlusAclentryResource' },
)

export type PlusAclentryResource = Static<typeof PlusAclentryResourceSchema>

export const AclSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'Description of the access granted, suitable for display.' }),
    ),
    items: Type.Optional(
      Type.Array(PlusAclentryResourceSchema, { description: 'The list of access entries.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies this resource as a collection of access controls. Value: "plus#acl".',
        default: 'plus#acl',
      }),
    ),
  },
  { ref: 'Acl' },
)

export type Acl = Static<typeof AclSchema>

export const PlaceSchema = Type.Object(
  {
    address: Type.Optional(
      Type.Object(
        {
          formatted: Type.Optional(
            Type.String({ description: 'The formatted address for display.' }),
          ),
        },
        { description: 'The physical address of the place.' },
      ),
    ),
    displayName: Type.Optional(Type.String({ description: 'The display name of the place.' })),
    id: Type.Optional(Type.String({ description: 'The id of the place.' })),
    kind: Type.Optional(
      Type.String({
        description: 'Identifies this resource as a place. Value: "plus#place".',
        default: 'plus#place',
      }),
    ),
    position: Type.Optional(
      Type.Object(
        {
          latitude: Type.Optional(Type.Number({ description: 'The latitude of this position.' })),
          longitude: Type.Optional(Type.Number({ description: 'The longitude of this position.' })),
        },
        { description: 'The position of the place.' },
      ),
    ),
  },
  { ref: 'Place' },
)

export type Place = Static<typeof PlaceSchema>

export const ActivitySchema = Type.Object(
  {
    access: Type.Optional(AclSchema),
    actor: Type.Optional(
      Type.Object(
        {
          clientSpecificActorInfo: Type.Optional(
            Type.Object(
              {
                youtubeActorInfo: Type.Optional(
                  Type.Object(
                    {
                      channelId: Type.Optional(
                        Type.String({
                          description: 'ID of the YouTube channel owned by the Actor.',
                        }),
                      ),
                    },
                    { description: 'Actor info specific to YouTube clients.' },
                  ),
                ),
              },
              { description: 'Actor info specific to particular clients.' },
            ),
          ),
          displayName: Type.Optional(
            Type.String({ description: 'The name of the actor, suitable for display.' }),
          ),
          id: Type.Optional(Type.String({ description: "The ID of the actor's Person resource." })),
          image: Type.Optional(
            Type.Object(
              {
                url: Type.Optional(
                  Type.String({
                    description:
                      "The URL of the actor's profile photo. To resize the image and crop it to a square, append the query string ?sz=x, where x is the dimension in pixels of each side.",
                  }),
                ),
              },
              { description: 'The image representation of the actor.' },
            ),
          ),
          name: Type.Optional(
            Type.Object(
              {
                familyName: Type.Optional(
                  Type.String({ description: 'The family name ("last name") of the actor.' }),
                ),
                givenName: Type.Optional(
                  Type.String({ description: 'The given name ("first name") of the actor.' }),
                ),
              },
              { description: 'An object representation of the individual components of name.' },
            ),
          ),
          url: Type.Optional(
            Type.String({ description: "The link to the actor's Google profile." }),
          ),
          verification: Type.Optional(
            Type.Object(
              {
                adHocVerified: Type.Optional(
                  Type.String({ description: 'Verification for one-time or manual processes.' }),
                ),
              },
              { description: 'Verification status of actor.' },
            ),
          ),
        },
        { description: 'The person who performed this activity.' },
      ),
    ),
    address: Type.Optional(
      Type.String({ description: 'Street address where this activity occurred.' }),
    ),
    annotation: Type.Optional(
      Type.String({
        description:
          'Additional content added by the person who shared this activity, applicable only when resharing an activity.',
      }),
    ),
    crosspostSource: Type.Optional(
      Type.String({
        description:
          'If this activity is a crosspost from another system, this property specifies the ID of the original activity.',
      }),
    ),
    etag: Type.Optional(
      Type.String({ description: 'ETag of this response for caching purposes.' }),
    ),
    geocode: Type.Optional(
      Type.String({
        description:
          'Latitude and longitude where this activity occurred. Format is latitude followed by longitude, space separated.',
      }),
    ),
    id: Type.Optional(Type.String({ description: 'The ID of this activity.' })),
    kind: Type.Optional(
      Type.String({
        description: 'Identifies this resource as an activity. Value: "plus#activity".',
        default: 'plus#activity',
      }),
    ),
    location: Type.Optional(PlaceSchema),
    object: Type.Optional(
      Type.Object(
        {
          actor: Type.Optional(
            Type.Object(
              {
                clientSpecificActorInfo: Type.Optional(
                  Type.Object(
                    {
                      youtubeActorInfo: Type.Optional(
                        Type.Object(
                          {
                            channelId: Type.Optional(
                              Type.String({
                                description: 'ID of the YouTube channel owned by the Actor.',
                              }),
                            ),
                          },
                          { description: 'Actor info specific to YouTube clients.' },
                        ),
                      ),
                    },
                    { description: 'Actor info specific to particular clients.' },
                  ),
                ),
                displayName: Type.Optional(
                  Type.String({
                    description: "The original actor's name, which is suitable for display.",
                  }),
                ),
                id: Type.Optional(Type.String({ description: 'ID of the original actor.' })),
                image: Type.Optional(
                  Type.Object(
                    {
                      url: Type.Optional(
                        Type.String({
                          description:
                            'A URL that points to a thumbnail photo of the original actor.',
                        }),
                      ),
                    },
                    { description: 'The image representation of the original actor.' },
                  ),
                ),
                url: Type.Optional(
                  Type.String({ description: "A link to the original actor's Google profile." }),
                ),
                verification: Type.Optional(
                  Type.Object(
                    {
                      adHocVerified: Type.Optional(
                        Type.String({
                          description: 'Verification for one-time or manual processes.',
                        }),
                      ),
                    },
                    { description: 'Verification status of actor.' },
                  ),
                ),
              },
              {
                description:
                  "If this activity's object is itself another activity, such as when a person reshares an activity, this property specifies the original activity's actor.",
              },
            ),
          ),
          attachments: Type.Optional(
            Type.Array(
              Type.Object({
                content: Type.Optional(
                  Type.String({
                    description:
                      'If the attachment is an article, this property contains a snippet of text from the article. It can also include descriptions for other types.',
                  }),
                ),
                displayName: Type.Optional(
                  Type.String({
                    description:
                      'The title of the attachment, such as a photo caption or an article title.',
                  }),
                ),
                embed: Type.Optional(
                  Type.Object(
                    {
                      type: Type.Optional(Type.String({ description: 'Media type of the link.' })),
                      url: Type.Optional(Type.String({ description: 'URL of the link.' })),
                    },
                    { description: 'If the attachment is a video, the embeddable link.' },
                  ),
                ),
                fullImage: Type.Optional(
                  Type.Object(
                    {
                      height: Type.Optional(
                        Type.Integer({
                          description: 'The height, in pixels, of the linked resource.',
                        }),
                      ),
                      type: Type.Optional(Type.String({ description: 'Media type of the link.' })),
                      url: Type.Optional(Type.String({ description: 'URL of the image.' })),
                      width: Type.Optional(
                        Type.Integer({
                          description: 'The width, in pixels, of the linked resource.',
                        }),
                      ),
                    },
                    { description: 'The full image URL for photo attachments.' },
                  ),
                ),
                id: Type.Optional(Type.String({ description: 'The ID of the attachment.' })),
                image: Type.Optional(
                  Type.Object(
                    {
                      height: Type.Optional(
                        Type.Integer({
                          description: 'The height, in pixels, of the linked resource.',
                        }),
                      ),
                      type: Type.Optional(Type.String({ description: 'Media type of the link.' })),
                      url: Type.Optional(Type.String({ description: 'Image URL.' })),
                      width: Type.Optional(
                        Type.Integer({
                          description: 'The width, in pixels, of the linked resource.',
                        }),
                      ),
                    },
                    { description: 'The preview image for photos or videos.' },
                  ),
                ),
                objectType: Type.Optional(
                  Type.String({
                    description:
                      'The type of media object. Possible values include, but are not limited to, the following values:  \n- "photo" - A photo. \n- "album" - A photo album. \n- "video" - A video. \n- "article" - An article, specified by a link.',
                  }),
                ),
                thumbnails: Type.Optional(
                  Type.Array(
                    Type.Object({
                      description: Type.Optional(
                        Type.String({ description: 'Potential name of the thumbnail.' }),
                      ),
                      image: Type.Optional(
                        Type.Object(
                          {
                            height: Type.Optional(
                              Type.Integer({
                                description: 'The height, in pixels, of the linked resource.',
                              }),
                            ),
                            type: Type.Optional(
                              Type.String({ description: 'Media type of the link.' }),
                            ),
                            url: Type.Optional(Type.String({ description: 'Image url.' })),
                            width: Type.Optional(
                              Type.Integer({
                                description: 'The width, in pixels, of the linked resource.',
                              }),
                            ),
                          },
                          { description: 'Image resource.' },
                        ),
                      ),
                      url: Type.Optional(
                        Type.String({ description: 'URL of the webpage containing the image.' }),
                      ),
                    }),
                    {
                      description:
                        'If the attachment is an album, this property is a list of potential additional thumbnails from the album.',
                    },
                  ),
                ),
                url: Type.Optional(
                  Type.String({
                    description: 'The link to the attachment, which should be of type text/html.',
                  }),
                ),
              }),
              { description: 'The media objects attached to this activity.' },
            ),
          ),
          content: Type.Optional(
            Type.String({
              description: 'The HTML-formatted content, which is suitable for display.',
            }),
          ),
          id: Type.Optional(
            Type.String({
              description:
                'The ID of the object. When resharing an activity, this is the ID of the activity that is being reshared.',
            }),
          ),
          objectType: Type.Optional(
            Type.String({
              description:
                'The type of the object. Possible values include, but are not limited to, the following values:  \n- "note" - Textual content. \n- "activity" - A Google+ activity.',
            }),
          ),
          originalContent: Type.Optional(
            Type.String({
              description:
                'The content (text) as provided by the author, which is stored without any HTML formatting. When creating or updating an activity, this value must be supplied as plain text in the request.',
            }),
          ),
          plusoners: Type.Optional(
            Type.Object(
              {
                selfLink: Type.Optional(
                  Type.String({
                    description: "The URL for the collection of people who +1'd this activity.",
                  }),
                ),
                totalItems: Type.Optional(
                  Type.Integer({ description: "Total number of people who +1'd this activity." }),
                ),
              },
              { description: "People who +1'd this activity." },
            ),
          ),
          replies: Type.Optional(
            Type.Object(
              {
                selfLink: Type.Optional(
                  Type.String({
                    description:
                      'The URL for the collection of comments in reply to this activity.',
                  }),
                ),
                totalItems: Type.Optional(
                  Type.Integer({ description: 'Total number of comments on this activity.' }),
                ),
              },
              { description: 'Comments in reply to this activity.' },
            ),
          ),
          resharers: Type.Optional(
            Type.Object(
              {
                selfLink: Type.Optional(
                  Type.String({ description: 'The URL for the collection of resharers.' }),
                ),
                totalItems: Type.Optional(
                  Type.Integer({
                    description: 'Total number of people who reshared this activity.',
                  }),
                ),
              },
              { description: 'People who reshared this activity.' },
            ),
          ),
          url: Type.Optional(
            Type.String({ description: 'The URL that points to the linked resource.' }),
          ),
        },
        { description: 'The object of this activity.' },
      ),
    ),
    placeId: Type.Optional(
      Type.String({ description: 'ID of the place where this activity occurred.' }),
    ),
    placeName: Type.Optional(
      Type.String({ description: 'Name of the place where this activity occurred.' }),
    ),
    provider: Type.Optional(
      Type.Object(
        { title: Type.Optional(Type.String({ description: 'Name of the service provider.' })) },
        { description: 'The service provider that initially published this activity.' },
      ),
    ),
    published: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The time at which this activity was initially published. Formatted as an RFC 3339 timestamp.',
      }),
    ),
    radius: Type.Optional(
      Type.String({
        description:
          'Radius, in meters, of the region where this activity occurred, centered at the latitude and longitude identified in geocode.',
      }),
    ),
    title: Type.Optional(Type.String({ description: 'Title of this activity.' })),
    updated: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The time at which this activity was last updated. Formatted as an RFC 3339 timestamp.',
      }),
    ),
    url: Type.Optional(Type.String({ description: 'The link to this activity.' })),
    verb: Type.Optional(
      Type.String({
        description:
          'This activity\'s verb, which indicates the action that was performed. Possible values include, but are not limited to, the following values:  \n- "post" - Publish content to the stream. \n- "share" - Reshare an activity.',
      }),
    ),
  },
  { ref: 'Activity' },
)

export type Activity = Static<typeof ActivitySchema>

export const ActivityFeedSchema = Type.Object(
  {
    etag: Type.Optional(
      Type.String({ description: 'ETag of this response for caching purposes.' }),
    ),
    id: Type.Optional(
      Type.String({ description: 'The ID of this collection of activities. Deprecated.' }),
    ),
    items: Type.Optional(
      Type.Array(ActivitySchema, { description: 'The activities in this page of results.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies this resource as a collection of activities. Value: "plus#activityFeed".',
        default: 'plus#activityFeed',
      }),
    ),
    nextLink: Type.Optional(Type.String({ description: 'Link to the next page of activities.' })),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The continuation token, which is used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
      }),
    ),
    selfLink: Type.Optional(Type.String({ description: 'Link to this activity resource.' })),
    title: Type.Optional(
      Type.String({
        description:
          'The title of this collection of activities, which is a truncated portion of the content.',
      }),
    ),
    updated: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The time at which this collection of activities was last updated. Formatted as an RFC 3339 timestamp.',
      }),
    ),
  },
  { ref: 'ActivityFeed' },
)

export type ActivityFeed = Static<typeof ActivityFeedSchema>

export const CommentSchema = Type.Object(
  {
    actor: Type.Optional(
      Type.Object(
        {
          clientSpecificActorInfo: Type.Optional(
            Type.Object(
              {
                youtubeActorInfo: Type.Optional(
                  Type.Object(
                    {
                      channelId: Type.Optional(
                        Type.String({
                          description: 'ID of the YouTube channel owned by the Actor.',
                        }),
                      ),
                    },
                    { description: 'Actor info specific to YouTube clients.' },
                  ),
                ),
              },
              { description: 'Actor info specific to particular clients.' },
            ),
          ),
          displayName: Type.Optional(
            Type.String({ description: 'The name of this actor, suitable for display.' }),
          ),
          id: Type.Optional(Type.String({ description: 'The ID of the actor.' })),
          image: Type.Optional(
            Type.Object(
              {
                url: Type.Optional(
                  Type.String({
                    description:
                      "The URL of the actor's profile photo. To resize the image and crop it to a square, append the query string ?sz=x, where x is the dimension in pixels of each side.",
                  }),
                ),
              },
              { description: 'The image representation of this actor.' },
            ),
          ),
          url: Type.Optional(
            Type.String({ description: 'A link to the Person resource for this actor.' }),
          ),
          verification: Type.Optional(
            Type.Object(
              {
                adHocVerified: Type.Optional(
                  Type.String({ description: 'Verification for one-time or manual processes.' }),
                ),
              },
              { description: 'Verification status of actor.' },
            ),
          ),
        },
        { description: 'The person who posted this comment.' },
      ),
    ),
    etag: Type.Optional(
      Type.String({ description: 'ETag of this response for caching purposes.' }),
    ),
    id: Type.Optional(Type.String({ description: 'The ID of this comment.' })),
    inReplyTo: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.Optional(Type.String({ description: 'The ID of the activity.' })),
          url: Type.Optional(Type.String({ description: 'The URL of the activity.' })),
        }),
        { description: 'The activity this comment replied to.' },
      ),
    ),
    kind: Type.Optional(
      Type.String({
        description: 'Identifies this resource as a comment. Value: "plus#comment".',
        default: 'plus#comment',
      }),
    ),
    object: Type.Optional(
      Type.Object(
        {
          content: Type.Optional(
            Type.String({ description: 'The HTML-formatted content, suitable for display.' }),
          ),
          objectType: Type.Optional(
            Type.String({
              description:
                'The object type of this comment. Possible values are:  \n- "comment" - A comment in reply to an activity.',
              default: 'comment',
            }),
          ),
          originalContent: Type.Optional(
            Type.String({
              description:
                'The content (text) as provided by the author, stored without any HTML formatting. When creating or updating a comment, this value must be supplied as plain text in the request.',
            }),
          ),
        },
        { description: 'The object of this comment.' },
      ),
    ),
    plusoners: Type.Optional(
      Type.Object(
        {
          totalItems: Type.Optional(
            Type.Integer({ description: "Total number of people who +1'd this comment." }),
          ),
        },
        { description: "People who +1'd this comment." },
      ),
    ),
    published: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The time at which this comment was initially published. Formatted as an RFC 3339 timestamp.',
      }),
    ),
    selfLink: Type.Optional(Type.String({ description: 'Link to this comment resource.' })),
    updated: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The time at which this comment was last updated. Formatted as an RFC 3339 timestamp.',
      }),
    ),
    verb: Type.Optional(
      Type.String({
        description:
          'This comment\'s verb, indicating what action was performed. Possible values are:  \n- "post" - Publish content to the stream.',
        default: 'post',
      }),
    ),
  },
  { ref: 'Comment' },
)

export type Comment = Static<typeof CommentSchema>

export const CommentFeedSchema = Type.Object(
  {
    etag: Type.Optional(
      Type.String({ description: 'ETag of this response for caching purposes.' }),
    ),
    id: Type.Optional(Type.String({ description: 'The ID of this collection of comments.' })),
    items: Type.Optional(
      Type.Array(CommentSchema, { description: 'The comments in this page of results.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies this resource as a collection of comments. Value: "plus#commentFeed".',
        default: 'plus#commentFeed',
      }),
    ),
    nextLink: Type.Optional(Type.String({ description: 'Link to the next page of activities.' })),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The continuation token, which is used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
      }),
    ),
    title: Type.Optional(Type.String({ description: 'The title of this collection of comments.' })),
    updated: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The time at which this collection of comments was last updated. Formatted as an RFC 3339 timestamp.',
      }),
    ),
  },
  { ref: 'CommentFeed' },
)

export type CommentFeed = Static<typeof CommentFeedSchema>

export const PersonSchema = Type.Object(
  {
    aboutMe: Type.Optional(Type.String({ description: 'A short biography for this person.' })),
    ageRange: Type.Optional(
      Type.Object(
        {
          max: Type.Optional(
            Type.Integer({
              description:
                'The age range\'s upper bound, if any. Possible values include, but are not limited to, the following:  \n- "17" - for age 17 \n- "20" - for age 20',
            }),
          ),
          min: Type.Optional(
            Type.Integer({
              description:
                'The age range\'s lower bound, if any. Possible values include, but are not limited to, the following:  \n- "21" - for age 21 \n- "18" - for age 18',
            }),
          ),
        },
        {
          description:
            "The age range of the person. Valid ranges are 17 or younger, 18 to 20, and 21 or older. Age is determined from the user's birthday using Western age reckoning.",
        },
      ),
    ),
    birthday: Type.Optional(
      Type.String({ description: "The person's date of birth, represented as YYYY-MM-DD." }),
    ),
    braggingRights: Type.Optional(
      Type.String({ description: 'The "bragging rights" line of this person.' }),
    ),
    circledByCount: Type.Optional(
      Type.Integer({
        description:
          'For followers who are visible, the number of people who have added this person or page to a circle.',
      }),
    ),
    cover: Type.Optional(
      Type.Object(
        {
          coverInfo: Type.Optional(
            Type.Object(
              {
                leftImageOffset: Type.Optional(
                  Type.Integer({
                    description:
                      'The difference between the left position of the cover image and the actual displayed cover image. Only valid for banner layout.',
                  }),
                ),
                topImageOffset: Type.Optional(
                  Type.Integer({
                    description:
                      'The difference between the top position of the cover image and the actual displayed cover image. Only valid for banner layout.',
                  }),
                ),
              },
              { description: 'Extra information about the cover photo.' },
            ),
          ),
          coverPhoto: Type.Optional(
            Type.Object(
              {
                height: Type.Optional(Type.Integer({ description: 'The height of the image.' })),
                url: Type.Optional(Type.String({ description: 'The URL of the image.' })),
                width: Type.Optional(Type.Integer({ description: 'The width of the image.' })),
              },
              { description: "The person's primary cover image." },
            ),
          ),
          layout: Type.Optional(
            Type.String({
              description:
                'The layout of the cover art. Possible values include, but are not limited to, the following values:  \n- "banner" - One large image banner.',
            }),
          ),
        },
        { description: 'The cover photo content.' },
      ),
    ),
    currentLocation: Type.Optional(
      Type.String({ description: '(this field is not currently used)' }),
    ),
    displayName: Type.Optional(
      Type.String({ description: 'The name of this person, which is suitable for display.' }),
    ),
    domain: Type.Optional(
      Type.String({
        description:
          "The hosted domain name for the user's Google Apps account. For instance, example.com. The plus.profile.emails.read or email scope is needed to get this domain name.",
      }),
    ),
    emails: Type.Optional(
      Type.Array(
        Type.Object({
          type: Type.Optional(
            Type.String({
              description:
                'The type of address. Possible values include, but are not limited to, the following values:  \n- "account" - Google account email address. \n- "home" - Home email address. \n- "work" - Work email address. \n- "other" - Other.',
            }),
          ),
          value: Type.Optional(Type.String({ description: 'The email address.' })),
        }),
        {
          description:
            'A list of email addresses that this person has, including their Google account email address, and the public verified email addresses on their Google+ profile. The plus.profile.emails.read scope is needed to retrieve these email addresses, or the email scope can be used to retrieve just the Google account email address.',
        },
      ),
    ),
    etag: Type.Optional(
      Type.String({ description: 'ETag of this response for caching purposes.' }),
    ),
    gender: Type.Optional(
      Type.String({
        description:
          'The person\'s gender. Possible values include, but are not limited to, the following values:  \n- "male" - Male gender. \n- "female" - Female gender. \n- "other" - Other.',
      }),
    ),
    id: Type.Optional(Type.String({ description: 'The ID of this person.' })),
    image: Type.Optional(
      Type.Object(
        {
          isDefault: Type.Optional(
            Type.Boolean({ description: "Whether the person's profile photo is the default one" }),
          ),
          url: Type.Optional(
            Type.String({
              description:
                "The URL of the person's profile photo. To resize the image and crop it to a square, append the query string ?sz=x, where x is the dimension in pixels of each side.",
            }),
          ),
        },
        { description: "The representation of the person's profile photo." },
      ),
    ),
    isPlusUser: Type.Optional(
      Type.Boolean({ description: 'Whether this user has signed up for Google+.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description: 'Identifies this resource as a person. Value: "plus#person".',
        default: 'plus#person',
      }),
    ),
    language: Type.Optional(
      Type.String({ description: "The user's preferred language for rendering." }),
    ),
    name: Type.Optional(
      Type.Object(
        {
          familyName: Type.Optional(
            Type.String({ description: 'The family name (last name) of this person.' }),
          ),
          formatted: Type.Optional(
            Type.String({
              description: 'The full name of this person, including middle names, suffixes, etc.',
            }),
          ),
          givenName: Type.Optional(
            Type.String({ description: 'The given name (first name) of this person.' }),
          ),
          honorificPrefix: Type.Optional(
            Type.String({
              description: 'The honorific prefixes (such as "Dr." or "Mrs.") for this person.',
            }),
          ),
          honorificSuffix: Type.Optional(
            Type.String({ description: 'The honorific suffixes (such as "Jr.") for this person.' }),
          ),
          middleName: Type.Optional(
            Type.String({ description: 'The middle name of this person.' }),
          ),
        },
        {
          description: "An object representation of the individual components of a person's name.",
        },
      ),
    ),
    nickname: Type.Optional(Type.String({ description: 'The nickname of this person.' })),
    objectType: Type.Optional(
      Type.String({
        description:
          'Type of person within Google+. Possible values include, but are not limited to, the following values:  \n- "person" - represents an actual person. \n- "page" - represents a page.',
      }),
    ),
    occupation: Type.Optional(Type.String({ description: 'The occupation of this person.' })),
    organizations: Type.Optional(
      Type.Array(
        Type.Object({
          department: Type.Optional(
            Type.String({ description: 'The department within the organization. Deprecated.' }),
          ),
          description: Type.Optional(
            Type.String({
              description:
                "A short description of the person's role in this organization. Deprecated.",
            }),
          ),
          endDate: Type.Optional(
            Type.String({ description: 'The date that the person left this organization.' }),
          ),
          location: Type.Optional(
            Type.String({ description: 'The location of this organization. Deprecated.' }),
          ),
          name: Type.Optional(Type.String({ description: 'The name of the organization.' })),
          primary: Type.Optional(
            Type.Boolean({
              description:
                'If "true", indicates this organization is the person\'s primary one, which is typically interpreted as the current one.',
            }),
          ),
          startDate: Type.Optional(
            Type.String({ description: 'The date that the person joined this organization.' }),
          ),
          title: Type.Optional(
            Type.String({ description: "The person's job title or role within the organization." }),
          ),
          type: Type.Optional(
            Type.String({
              description:
                'The type of organization. Possible values include, but are not limited to, the following values:  \n- "work" - Work. \n- "school" - School.',
            }),
          ),
        }),
        {
          description:
            'A list of current or past organizations with which this person is associated.',
        },
      ),
    ),
    placesLived: Type.Optional(
      Type.Array(
        Type.Object({
          primary: Type.Optional(
            Type.Boolean({
              description:
                'If "true", this place of residence is this person\'s primary residence.',
            }),
          ),
          value: Type.Optional(
            Type.String({
              description:
                'A place where this person has lived. For example: "Seattle, WA", "Near Toronto".',
            }),
          ),
        }),
        { description: 'A list of places where this person has lived.' },
      ),
    ),
    plusOneCount: Type.Optional(
      Type.Integer({
        description: "If a Google+ Page, the number of people who have +1'd this page.",
      }),
    ),
    relationshipStatus: Type.Optional(
      Type.String({
        description:
          'The person\'s relationship status. Possible values include, but are not limited to, the following values:  \n- "single" - Person is single. \n- "in_a_relationship" - Person is in a relationship. \n- "engaged" - Person is engaged. \n- "married" - Person is married. \n- "its_complicated" - The relationship is complicated. \n- "open_relationship" - Person is in an open relationship. \n- "widowed" - Person is widowed. \n- "in_domestic_partnership" - Person is in a domestic partnership. \n- "in_civil_union" - Person is in a civil union.',
      }),
    ),
    skills: Type.Optional(Type.String({ description: "The person's skills." })),
    tagline: Type.Optional(
      Type.String({ description: 'The brief description (tagline) of this person.' }),
    ),
    url: Type.Optional(Type.String({ description: "The URL of this person's profile." })),
    urls: Type.Optional(
      Type.Array(
        Type.Object({
          label: Type.Optional(Type.String({ description: 'The label of the URL.' })),
          type: Type.Optional(
            Type.String({
              description:
                'The type of URL. Possible values include, but are not limited to, the following values:  \n- "otherProfile" - URL for another profile. \n- "contributor" - URL to a site for which this person is a contributor. \n- "website" - URL for this Google+ Page\'s primary website. \n- "other" - Other URL.',
            }),
          ),
          value: Type.Optional(Type.String({ description: 'The URL value.' })),
        }),
        { description: 'A list of URLs for this person.' },
      ),
    ),
    verified: Type.Optional(
      Type.Boolean({ description: 'Whether the person or Google+ Page has been verified.' }),
    ),
  },
  { ref: 'Person' },
)

export type Person = Static<typeof PersonSchema>

export const PeopleFeedSchema = Type.Object(
  {
    etag: Type.Optional(
      Type.String({ description: 'ETag of this response for caching purposes.' }),
    ),
    items: Type.Optional(
      Type.Array(PersonSchema, {
        description:
          'The people in this page of results. Each item includes the id, displayName, image, and url for the person. To retrieve additional profile data, see the people.get method.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies this resource as a collection of people. Value: "plus#peopleFeed".',
        default: 'plus#peopleFeed',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The continuation token, which is used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
      }),
    ),
    selfLink: Type.Optional(Type.String({ description: 'Link to this resource.' })),
    title: Type.Optional(Type.String({ description: 'The title of this collection of people.' })),
    totalItems: Type.Optional(
      Type.Integer({
        description:
          'The total number of people available in this list. The number of people in a response might be smaller due to paging. This might not be set for all collections.',
      }),
    ),
  },
  { ref: 'PeopleFeed' },
)

export type PeopleFeed = Static<typeof PeopleFeedSchema>

export const AltParamsSchema = resolver(toStandardSchemaV1(Type.Literal('json')))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UserIpParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/plus.login':
          'View your basic profile info, including your age range and language',
        'https://www.googleapis.com/auth/plus.me':
          'Associate you with your personal info on Google',
        'https://www.googleapis.com/auth/userinfo.email': 'View your email address',
        'https://www.googleapis.com/auth/userinfo.profile':
          "See your personal info, including any personal info you've made publicly available",
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/plus.login':
          'View your basic profile info, including your age range and language',
        'https://www.googleapis.com/auth/plus.me':
          'Associate you with your personal info on Google',
        'https://www.googleapis.com/auth/userinfo.email': 'View your email address',
        'https://www.googleapis.com/auth/userinfo.profile':
          "See your personal info, including any personal info you've made publicly available",
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}
