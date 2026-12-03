import { t } from 'elysia'

export const PlusAclentryResourceSchema = t.Object({
  displayName: t.Optional(
    t.String({ description: 'A descriptive name for this entry. Suitable for display.' }),
  ),
  id: t.Optional(
    t.String({
      description:
        'The ID of the entry. For entries of type "person" or "circle", this is the ID of the resource. For other types, this property is not set.',
    }),
  ),
  type: t.Optional(
    t.String({
      description:
        'The type of entry describing to whom access is granted. Possible values are:  \n- "person" - Access to an individual. \n- "circle" - Access to members of a circle. \n- "myCircles" - Access to members of all the person\'s circles. \n- "extendedCircles" - Access to members of all the person\'s circles, plus all of the people in their circles. \n- "domain" - Access to members of the person\'s Google Apps domain. \n- "public" - Access to anyone on the web.',
    }),
  ),
})

export const AclSchema = t.Object({
  description: t.Optional(
    t.String({ description: 'Description of the access granted, suitable for display.' }),
  ),
  items: t.Optional(
    t.Array(PlusAclentryResourceSchema, { description: 'The list of access entries.' }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Identifies this resource as a collection of access controls. Value: "plus#acl".',
      default: 'plus#acl',
    }),
  ),
})

export const PlaceSchema = t.Object({
  address: t.Optional(
    t.Object(
      { formatted: t.Optional(t.String({ description: 'The formatted address for display.' })) },
      { description: 'The physical address of the place.' },
    ),
  ),
  displayName: t.Optional(t.String({ description: 'The display name of the place.' })),
  id: t.Optional(t.String({ description: 'The id of the place.' })),
  kind: t.Optional(
    t.String({
      description: 'Identifies this resource as a place. Value: "plus#place".',
      default: 'plus#place',
    }),
  ),
  position: t.Optional(
    t.Object(
      {
        latitude: t.Optional(
          t.Number({ format: 'double', description: 'The latitude of this position.' }),
        ),
        longitude: t.Optional(
          t.Number({ format: 'double', description: 'The longitude of this position.' }),
        ),
      },
      { description: 'The position of the place.' },
    ),
  ),
})

export const ActivitySchema = t.Object({
  access: t.Optional(AclSchema),
  actor: t.Optional(
    t.Object(
      {
        clientSpecificActorInfo: t.Optional(
          t.Object(
            {
              youtubeActorInfo: t.Optional(
                t.Object(
                  {
                    channelId: t.Optional(
                      t.String({ description: 'ID of the YouTube channel owned by the Actor.' }),
                    ),
                  },
                  { description: 'Actor info specific to YouTube clients.' },
                ),
              ),
            },
            { description: 'Actor info specific to particular clients.' },
          ),
        ),
        displayName: t.Optional(
          t.String({ description: 'The name of the actor, suitable for display.' }),
        ),
        id: t.Optional(t.String({ description: "The ID of the actor's Person resource." })),
        image: t.Optional(
          t.Object(
            {
              url: t.Optional(
                t.String({
                  description:
                    "The URL of the actor's profile photo. To resize the image and crop it to a square, append the query string ?sz=x, where x is the dimension in pixels of each side.",
                }),
              ),
            },
            { description: 'The image representation of the actor.' },
          ),
        ),
        name: t.Optional(
          t.Object(
            {
              familyName: t.Optional(
                t.String({ description: 'The family name ("last name") of the actor.' }),
              ),
              givenName: t.Optional(
                t.String({ description: 'The given name ("first name") of the actor.' }),
              ),
            },
            { description: 'An object representation of the individual components of name.' },
          ),
        ),
        url: t.Optional(t.String({ description: "The link to the actor's Google profile." })),
        verification: t.Optional(
          t.Object(
            {
              adHocVerified: t.Optional(
                t.String({ description: 'Verification for one-time or manual processes.' }),
              ),
            },
            { description: 'Verification status of actor.' },
          ),
        ),
      },
      { description: 'The person who performed this activity.' },
    ),
  ),
  address: t.Optional(t.String({ description: 'Street address where this activity occurred.' })),
  annotation: t.Optional(
    t.String({
      description:
        'Additional content added by the person who shared this activity, applicable only when resharing an activity.',
    }),
  ),
  crosspostSource: t.Optional(
    t.String({
      description:
        'If this activity is a crosspost from another system, this property specifies the ID of the original activity.',
    }),
  ),
  etag: t.Optional(t.String({ description: 'ETag of this response for caching purposes.' })),
  geocode: t.Optional(
    t.String({
      description:
        'Latitude and longitude where this activity occurred. Format is latitude followed by longitude, space separated.',
    }),
  ),
  id: t.Optional(t.String({ description: 'The ID of this activity.' })),
  kind: t.Optional(
    t.String({
      description: 'Identifies this resource as an activity. Value: "plus#activity".',
      default: 'plus#activity',
    }),
  ),
  location: t.Optional(PlaceSchema),
  object: t.Optional(
    t.Object(
      {
        actor: t.Optional(
          t.Object(
            {
              clientSpecificActorInfo: t.Optional(
                t.Object(
                  {
                    youtubeActorInfo: t.Optional(
                      t.Object(
                        {
                          channelId: t.Optional(
                            t.String({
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
              displayName: t.Optional(
                t.String({
                  description: "The original actor's name, which is suitable for display.",
                }),
              ),
              id: t.Optional(t.String({ description: 'ID of the original actor.' })),
              image: t.Optional(
                t.Object(
                  {
                    url: t.Optional(
                      t.String({
                        description:
                          'A URL that points to a thumbnail photo of the original actor.',
                      }),
                    ),
                  },
                  { description: 'The image representation of the original actor.' },
                ),
              ),
              url: t.Optional(
                t.String({ description: "A link to the original actor's Google profile." }),
              ),
              verification: t.Optional(
                t.Object(
                  {
                    adHocVerified: t.Optional(
                      t.String({ description: 'Verification for one-time or manual processes.' }),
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
        attachments: t.Optional(
          t.Array(
            t.Object({
              content: t.Optional(
                t.String({
                  description:
                    'If the attachment is an article, this property contains a snippet of text from the article. It can also include descriptions for other types.',
                }),
              ),
              displayName: t.Optional(
                t.String({
                  description:
                    'The title of the attachment, such as a photo caption or an article title.',
                }),
              ),
              embed: t.Optional(
                t.Object(
                  {
                    type: t.Optional(t.String({ description: 'Media type of the link.' })),
                    url: t.Optional(t.String({ description: 'URL of the link.' })),
                  },
                  { description: 'If the attachment is a video, the embeddable link.' },
                ),
              ),
              fullImage: t.Optional(
                t.Object(
                  {
                    height: t.Optional(
                      t.Integer({
                        format: 'uint32',
                        maximum: 9007199254740991,
                        description: 'The height, in pixels, of the linked resource.',
                      }),
                    ),
                    type: t.Optional(t.String({ description: 'Media type of the link.' })),
                    url: t.Optional(t.String({ description: 'URL of the image.' })),
                    width: t.Optional(
                      t.Integer({
                        format: 'uint32',
                        maximum: 9007199254740991,
                        description: 'The width, in pixels, of the linked resource.',
                      }),
                    ),
                  },
                  { description: 'The full image URL for photo attachments.' },
                ),
              ),
              id: t.Optional(t.String({ description: 'The ID of the attachment.' })),
              image: t.Optional(
                t.Object(
                  {
                    height: t.Optional(
                      t.Integer({
                        format: 'uint32',
                        maximum: 9007199254740991,
                        description: 'The height, in pixels, of the linked resource.',
                      }),
                    ),
                    type: t.Optional(t.String({ description: 'Media type of the link.' })),
                    url: t.Optional(t.String({ description: 'Image URL.' })),
                    width: t.Optional(
                      t.Integer({
                        format: 'uint32',
                        maximum: 9007199254740991,
                        description: 'The width, in pixels, of the linked resource.',
                      }),
                    ),
                  },
                  { description: 'The preview image for photos or videos.' },
                ),
              ),
              objectType: t.Optional(
                t.String({
                  description:
                    'The type of media object. Possible values include, but are not limited to, the following values:  \n- "photo" - A photo. \n- "album" - A photo album. \n- "video" - A video. \n- "article" - An article, specified by a link.',
                }),
              ),
              thumbnails: t.Optional(
                t.Array(
                  t.Object({
                    description: t.Optional(
                      t.String({ description: 'Potential name of the thumbnail.' }),
                    ),
                    image: t.Optional(
                      t.Object(
                        {
                          height: t.Optional(
                            t.Integer({
                              format: 'uint32',
                              maximum: 9007199254740991,
                              description: 'The height, in pixels, of the linked resource.',
                            }),
                          ),
                          type: t.Optional(t.String({ description: 'Media type of the link.' })),
                          url: t.Optional(t.String({ description: 'Image url.' })),
                          width: t.Optional(
                            t.Integer({
                              format: 'uint32',
                              maximum: 9007199254740991,
                              description: 'The width, in pixels, of the linked resource.',
                            }),
                          ),
                        },
                        { description: 'Image resource.' },
                      ),
                    ),
                    url: t.Optional(
                      t.String({ description: 'URL of the webpage containing the image.' }),
                    ),
                  }),
                  {
                    description:
                      'If the attachment is an album, this property is a list of potential additional thumbnails from the album.',
                  },
                ),
              ),
              url: t.Optional(
                t.String({
                  description: 'The link to the attachment, which should be of type text/html.',
                }),
              ),
            }),
            { description: 'The media objects attached to this activity.' },
          ),
        ),
        content: t.Optional(
          t.String({ description: 'The HTML-formatted content, which is suitable for display.' }),
        ),
        id: t.Optional(
          t.String({
            description:
              'The ID of the object. When resharing an activity, this is the ID of the activity that is being reshared.',
          }),
        ),
        objectType: t.Optional(
          t.String({
            description:
              'The type of the object. Possible values include, but are not limited to, the following values:  \n- "note" - Textual content. \n- "activity" - A Google+ activity.',
          }),
        ),
        originalContent: t.Optional(
          t.String({
            description:
              'The content (text) as provided by the author, which is stored without any HTML formatting. When creating or updating an activity, this value must be supplied as plain text in the request.',
          }),
        ),
        plusoners: t.Optional(
          t.Object(
            {
              selfLink: t.Optional(
                t.String({
                  description: "The URL for the collection of people who +1'd this activity.",
                }),
              ),
              totalItems: t.Optional(
                t.Integer({
                  format: 'uint32',
                  maximum: 9007199254740991,
                  description: "Total number of people who +1'd this activity.",
                }),
              ),
            },
            { description: "People who +1'd this activity." },
          ),
        ),
        replies: t.Optional(
          t.Object(
            {
              selfLink: t.Optional(
                t.String({
                  description: 'The URL for the collection of comments in reply to this activity.',
                }),
              ),
              totalItems: t.Optional(
                t.Integer({
                  format: 'uint32',
                  maximum: 9007199254740991,
                  description: 'Total number of comments on this activity.',
                }),
              ),
            },
            { description: 'Comments in reply to this activity.' },
          ),
        ),
        resharers: t.Optional(
          t.Object(
            {
              selfLink: t.Optional(
                t.String({ description: 'The URL for the collection of resharers.' }),
              ),
              totalItems: t.Optional(
                t.Integer({
                  format: 'uint32',
                  maximum: 9007199254740991,
                  description: 'Total number of people who reshared this activity.',
                }),
              ),
            },
            { description: 'People who reshared this activity.' },
          ),
        ),
        url: t.Optional(t.String({ description: 'The URL that points to the linked resource.' })),
      },
      { description: 'The object of this activity.' },
    ),
  ),
  placeId: t.Optional(t.String({ description: 'ID of the place where this activity occurred.' })),
  placeName: t.Optional(
    t.String({ description: 'Name of the place where this activity occurred.' }),
  ),
  provider: t.Optional(
    t.Object(
      { title: t.Optional(t.String({ description: 'Name of the service provider.' })) },
      { description: 'The service provider that initially published this activity.' },
    ),
  ),
  published: t.Optional(
    t.Date({
      description:
        'The time at which this activity was initially published. Formatted as an RFC 3339 timestamp.',
    }),
  ),
  radius: t.Optional(
    t.String({
      description:
        'Radius, in meters, of the region where this activity occurred, centered at the latitude and longitude identified in geocode.',
    }),
  ),
  title: t.Optional(t.String({ description: 'Title of this activity.' })),
  updated: t.Optional(
    t.Date({
      description:
        'The time at which this activity was last updated. Formatted as an RFC 3339 timestamp.',
    }),
  ),
  url: t.Optional(t.String({ description: 'The link to this activity.' })),
  verb: t.Optional(
    t.String({
      description:
        'This activity\'s verb, which indicates the action that was performed. Possible values include, but are not limited to, the following values:  \n- "post" - Publish content to the stream. \n- "share" - Reshare an activity.',
    }),
  ),
})

export const ActivityFeedSchema = t.Object({
  etag: t.Optional(t.String({ description: 'ETag of this response for caching purposes.' })),
  id: t.Optional(t.String({ description: 'The ID of this collection of activities. Deprecated.' })),
  items: t.Optional(
    t.Array(ActivitySchema, { description: 'The activities in this page of results.' }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Identifies this resource as a collection of activities. Value: "plus#activityFeed".',
      default: 'plus#activityFeed',
    }),
  ),
  nextLink: t.Optional(t.String({ description: 'Link to the next page of activities.' })),
  nextPageToken: t.Optional(
    t.String({
      description:
        'The continuation token, which is used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
    }),
  ),
  selfLink: t.Optional(t.String({ description: 'Link to this activity resource.' })),
  title: t.Optional(
    t.String({
      description:
        'The title of this collection of activities, which is a truncated portion of the content.',
    }),
  ),
  updated: t.Optional(
    t.Date({
      description:
        'The time at which this collection of activities was last updated. Formatted as an RFC 3339 timestamp.',
    }),
  ),
})

export const CommentSchema = t.Object({
  actor: t.Optional(
    t.Object(
      {
        clientSpecificActorInfo: t.Optional(
          t.Object(
            {
              youtubeActorInfo: t.Optional(
                t.Object(
                  {
                    channelId: t.Optional(
                      t.String({ description: 'ID of the YouTube channel owned by the Actor.' }),
                    ),
                  },
                  { description: 'Actor info specific to YouTube clients.' },
                ),
              ),
            },
            { description: 'Actor info specific to particular clients.' },
          ),
        ),
        displayName: t.Optional(
          t.String({ description: 'The name of this actor, suitable for display.' }),
        ),
        id: t.Optional(t.String({ description: 'The ID of the actor.' })),
        image: t.Optional(
          t.Object(
            {
              url: t.Optional(
                t.String({
                  description:
                    "The URL of the actor's profile photo. To resize the image and crop it to a square, append the query string ?sz=x, where x is the dimension in pixels of each side.",
                }),
              ),
            },
            { description: 'The image representation of this actor.' },
          ),
        ),
        url: t.Optional(t.String({ description: 'A link to the Person resource for this actor.' })),
        verification: t.Optional(
          t.Object(
            {
              adHocVerified: t.Optional(
                t.String({ description: 'Verification for one-time or manual processes.' }),
              ),
            },
            { description: 'Verification status of actor.' },
          ),
        ),
      },
      { description: 'The person who posted this comment.' },
    ),
  ),
  etag: t.Optional(t.String({ description: 'ETag of this response for caching purposes.' })),
  id: t.Optional(t.String({ description: 'The ID of this comment.' })),
  inReplyTo: t.Optional(
    t.Array(
      t.Object({
        id: t.Optional(t.String({ description: 'The ID of the activity.' })),
        url: t.Optional(t.String({ description: 'The URL of the activity.' })),
      }),
      { description: 'The activity this comment replied to.' },
    ),
  ),
  kind: t.Optional(
    t.String({
      description: 'Identifies this resource as a comment. Value: "plus#comment".',
      default: 'plus#comment',
    }),
  ),
  object: t.Optional(
    t.Object(
      {
        content: t.Optional(
          t.String({ description: 'The HTML-formatted content, suitable for display.' }),
        ),
        objectType: t.Optional(
          t.String({
            description:
              'The object type of this comment. Possible values are:  \n- "comment" - A comment in reply to an activity.',
            default: 'comment',
          }),
        ),
        originalContent: t.Optional(
          t.String({
            description:
              'The content (text) as provided by the author, stored without any HTML formatting. When creating or updating a comment, this value must be supplied as plain text in the request.',
          }),
        ),
      },
      { description: 'The object of this comment.' },
    ),
  ),
  plusoners: t.Optional(
    t.Object(
      {
        totalItems: t.Optional(
          t.Integer({
            format: 'uint32',
            maximum: 9007199254740991,
            description: "Total number of people who +1'd this comment.",
          }),
        ),
      },
      { description: "People who +1'd this comment." },
    ),
  ),
  published: t.Optional(
    t.Date({
      description:
        'The time at which this comment was initially published. Formatted as an RFC 3339 timestamp.',
    }),
  ),
  selfLink: t.Optional(t.String({ description: 'Link to this comment resource.' })),
  updated: t.Optional(
    t.Date({
      description:
        'The time at which this comment was last updated. Formatted as an RFC 3339 timestamp.',
    }),
  ),
  verb: t.Optional(
    t.String({
      description:
        'This comment\'s verb, indicating what action was performed. Possible values are:  \n- "post" - Publish content to the stream.',
      default: 'post',
    }),
  ),
})

export const CommentFeedSchema = t.Object({
  etag: t.Optional(t.String({ description: 'ETag of this response for caching purposes.' })),
  id: t.Optional(t.String({ description: 'The ID of this collection of comments.' })),
  items: t.Optional(
    t.Array(CommentSchema, { description: 'The comments in this page of results.' }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Identifies this resource as a collection of comments. Value: "plus#commentFeed".',
      default: 'plus#commentFeed',
    }),
  ),
  nextLink: t.Optional(t.String({ description: 'Link to the next page of activities.' })),
  nextPageToken: t.Optional(
    t.String({
      description:
        'The continuation token, which is used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
    }),
  ),
  title: t.Optional(t.String({ description: 'The title of this collection of comments.' })),
  updated: t.Optional(
    t.Date({
      description:
        'The time at which this collection of comments was last updated. Formatted as an RFC 3339 timestamp.',
    }),
  ),
})

export const PersonSchema = t.Object({
  aboutMe: t.Optional(t.String({ description: 'A short biography for this person.' })),
  ageRange: t.Optional(
    t.Object(
      {
        max: t.Optional(
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            description:
              'The age range\'s upper bound, if any. Possible values include, but are not limited to, the following:  \n- "17" - for age 17 \n- "20" - for age 20',
          }),
        ),
        min: t.Optional(
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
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
  birthday: t.Optional(
    t.String({ description: "The person's date of birth, represented as YYYY-MM-DD." }),
  ),
  braggingRights: t.Optional(
    t.String({ description: 'The "bragging rights" line of this person.' }),
  ),
  circledByCount: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'For followers who are visible, the number of people who have added this person or page to a circle.',
    }),
  ),
  cover: t.Optional(
    t.Object(
      {
        coverInfo: t.Optional(
          t.Object(
            {
              leftImageOffset: t.Optional(
                t.Integer({
                  format: 'int32',
                  minimum: -2147483648,
                  maximum: 2147483647,
                  description:
                    'The difference between the left position of the cover image and the actual displayed cover image. Only valid for banner layout.',
                }),
              ),
              topImageOffset: t.Optional(
                t.Integer({
                  format: 'int32',
                  minimum: -2147483648,
                  maximum: 2147483647,
                  description:
                    'The difference between the top position of the cover image and the actual displayed cover image. Only valid for banner layout.',
                }),
              ),
            },
            { description: 'Extra information about the cover photo.' },
          ),
        ),
        coverPhoto: t.Optional(
          t.Object(
            {
              height: t.Optional(
                t.Integer({
                  format: 'int32',
                  minimum: -2147483648,
                  maximum: 2147483647,
                  description: 'The height of the image.',
                }),
              ),
              url: t.Optional(t.String({ description: 'The URL of the image.' })),
              width: t.Optional(
                t.Integer({
                  format: 'int32',
                  minimum: -2147483648,
                  maximum: 2147483647,
                  description: 'The width of the image.',
                }),
              ),
            },
            { description: "The person's primary cover image." },
          ),
        ),
        layout: t.Optional(
          t.String({
            description:
              'The layout of the cover art. Possible values include, but are not limited to, the following values:  \n- "banner" - One large image banner.',
          }),
        ),
      },
      { description: 'The cover photo content.' },
    ),
  ),
  currentLocation: t.Optional(t.String({ description: '(this field is not currently used)' })),
  displayName: t.Optional(
    t.String({ description: 'The name of this person, which is suitable for display.' }),
  ),
  domain: t.Optional(
    t.String({
      description:
        "The hosted domain name for the user's Google Apps account. For instance, example.com. The plus.profile.emails.read or email scope is needed to get this domain name.",
    }),
  ),
  emails: t.Optional(
    t.Array(
      t.Object({
        type: t.Optional(
          t.String({
            description:
              'The type of address. Possible values include, but are not limited to, the following values:  \n- "account" - Google account email address. \n- "home" - Home email address. \n- "work" - Work email address. \n- "other" - Other.',
          }),
        ),
        value: t.Optional(t.String({ description: 'The email address.' })),
      }),
      {
        description:
          'A list of email addresses that this person has, including their Google account email address, and the public verified email addresses on their Google+ profile. The plus.profile.emails.read scope is needed to retrieve these email addresses, or the email scope can be used to retrieve just the Google account email address.',
      },
    ),
  ),
  etag: t.Optional(t.String({ description: 'ETag of this response for caching purposes.' })),
  gender: t.Optional(
    t.String({
      description:
        'The person\'s gender. Possible values include, but are not limited to, the following values:  \n- "male" - Male gender. \n- "female" - Female gender. \n- "other" - Other.',
    }),
  ),
  id: t.Optional(t.String({ description: 'The ID of this person.' })),
  image: t.Optional(
    t.Object(
      {
        isDefault: t.Optional(
          t.Boolean({ description: "Whether the person's profile photo is the default one" }),
        ),
        url: t.Optional(
          t.String({
            description:
              "The URL of the person's profile photo. To resize the image and crop it to a square, append the query string ?sz=x, where x is the dimension in pixels of each side.",
          }),
        ),
      },
      { description: "The representation of the person's profile photo." },
    ),
  ),
  isPlusUser: t.Optional(
    t.Boolean({ description: 'Whether this user has signed up for Google+.' }),
  ),
  kind: t.Optional(
    t.String({
      description: 'Identifies this resource as a person. Value: "plus#person".',
      default: 'plus#person',
    }),
  ),
  language: t.Optional(t.String({ description: "The user's preferred language for rendering." })),
  name: t.Optional(
    t.Object(
      {
        familyName: t.Optional(
          t.String({ description: 'The family name (last name) of this person.' }),
        ),
        formatted: t.Optional(
          t.String({
            description: 'The full name of this person, including middle names, suffixes, etc.',
          }),
        ),
        givenName: t.Optional(
          t.String({ description: 'The given name (first name) of this person.' }),
        ),
        honorificPrefix: t.Optional(
          t.String({
            description: 'The honorific prefixes (such as "Dr." or "Mrs.") for this person.',
          }),
        ),
        honorificSuffix: t.Optional(
          t.String({ description: 'The honorific suffixes (such as "Jr.") for this person.' }),
        ),
        middleName: t.Optional(t.String({ description: 'The middle name of this person.' })),
      },
      { description: "An object representation of the individual components of a person's name." },
    ),
  ),
  nickname: t.Optional(t.String({ description: 'The nickname of this person.' })),
  objectType: t.Optional(
    t.String({
      description:
        'Type of person within Google+. Possible values include, but are not limited to, the following values:  \n- "person" - represents an actual person. \n- "page" - represents a page.',
    }),
  ),
  occupation: t.Optional(t.String({ description: 'The occupation of this person.' })),
  organizations: t.Optional(
    t.Array(
      t.Object({
        department: t.Optional(
          t.String({ description: 'The department within the organization. Deprecated.' }),
        ),
        description: t.Optional(
          t.String({
            description:
              "A short description of the person's role in this organization. Deprecated.",
          }),
        ),
        endDate: t.Optional(
          t.String({ description: 'The date that the person left this organization.' }),
        ),
        location: t.Optional(
          t.String({ description: 'The location of this organization. Deprecated.' }),
        ),
        name: t.Optional(t.String({ description: 'The name of the organization.' })),
        primary: t.Optional(
          t.Boolean({
            description:
              'If "true", indicates this organization is the person\'s primary one, which is typically interpreted as the current one.',
          }),
        ),
        startDate: t.Optional(
          t.String({ description: 'The date that the person joined this organization.' }),
        ),
        title: t.Optional(
          t.String({ description: "The person's job title or role within the organization." }),
        ),
        type: t.Optional(
          t.String({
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
  placesLived: t.Optional(
    t.Array(
      t.Object({
        primary: t.Optional(
          t.Boolean({
            description: 'If "true", this place of residence is this person\'s primary residence.',
          }),
        ),
        value: t.Optional(
          t.String({
            description:
              'A place where this person has lived. For example: "Seattle, WA", "Near Toronto".',
          }),
        ),
      }),
      { description: 'A list of places where this person has lived.' },
    ),
  ),
  plusOneCount: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: "If a Google+ Page, the number of people who have +1'd this page.",
    }),
  ),
  relationshipStatus: t.Optional(
    t.String({
      description:
        'The person\'s relationship status. Possible values include, but are not limited to, the following values:  \n- "single" - Person is single. \n- "in_a_relationship" - Person is in a relationship. \n- "engaged" - Person is engaged. \n- "married" - Person is married. \n- "its_complicated" - The relationship is complicated. \n- "open_relationship" - Person is in an open relationship. \n- "widowed" - Person is widowed. \n- "in_domestic_partnership" - Person is in a domestic partnership. \n- "in_civil_union" - Person is in a civil union.',
    }),
  ),
  skills: t.Optional(t.String({ description: "The person's skills." })),
  tagline: t.Optional(t.String({ description: 'The brief description (tagline) of this person.' })),
  url: t.Optional(t.String({ description: "The URL of this person's profile." })),
  urls: t.Optional(
    t.Array(
      t.Object({
        label: t.Optional(t.String({ description: 'The label of the URL.' })),
        type: t.Optional(
          t.String({
            description:
              'The type of URL. Possible values include, but are not limited to, the following values:  \n- "otherProfile" - URL for another profile. \n- "contributor" - URL to a site for which this person is a contributor. \n- "website" - URL for this Google+ Page\'s primary website. \n- "other" - Other URL.',
          }),
        ),
        value: t.Optional(t.String({ description: 'The URL value.' })),
      }),
      { description: 'A list of URLs for this person.' },
    ),
  ),
  verified: t.Optional(
    t.Boolean({ description: 'Whether the person or Google+ Page has been verified.' }),
  ),
})

export const PeopleFeedSchema = t.Object({
  etag: t.Optional(t.String({ description: 'ETag of this response for caching purposes.' })),
  items: t.Optional(
    t.Array(PersonSchema, {
      description:
        'The people in this page of results. Each item includes the id, displayName, image, and url for the person. To retrieve additional profile data, see the people.get method.',
    }),
  ),
  kind: t.Optional(
    t.String({
      description: 'Identifies this resource as a collection of people. Value: "plus#peopleFeed".',
      default: 'plus#peopleFeed',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({
      description:
        'The continuation token, which is used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
    }),
  ),
  selfLink: t.Optional(t.String({ description: 'Link to this resource.' })),
  title: t.Optional(t.String({ description: 'The title of this collection of people.' })),
  totalItems: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'The total number of people available in this list. The number of people in a response might be smaller due to paging. This might not be set for all collections.',
    }),
  ),
})
