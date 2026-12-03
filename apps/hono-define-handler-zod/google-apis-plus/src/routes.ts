import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const PlusAclentryResourceSchema = z.object({
  displayName: z
    .string()
    .meta({ description: 'A descriptive name for this entry. Suitable for display.' })
    .exactOptional(),
  id: z
    .string()
    .meta({
      description:
        'The ID of the entry. For entries of type "person" or "circle", this is the ID of the resource. For other types, this property is not set.',
    })
    .exactOptional(),
  type: z
    .string()
    .meta({
      description:
        'The type of entry describing to whom access is granted. Possible values are:  \n- "person" - Access to an individual. \n- "circle" - Access to members of a circle. \n- "myCircles" - Access to members of all the person\'s circles. \n- "extendedCircles" - Access to members of all the person\'s circles, plus all of the people in their circles. \n- "domain" - Access to members of the person\'s Google Apps domain. \n- "public" - Access to anyone on the web.',
    })
    .exactOptional(),
})

export type PlusAclentryResource = z.infer<typeof PlusAclentryResourceSchema>

export const AclSchema = z.object({
  description: z
    .string()
    .meta({ description: 'Description of the access granted, suitable for display.' })
    .exactOptional(),
  items: z
    .array(PlusAclentryResourceSchema)
    .meta({ description: 'The list of access entries.' })
    .exactOptional(),
  kind: z
    .string()
    .default('plus#acl')
    .meta({
      description:
        'Identifies this resource as a collection of access controls. Value: "plus#acl".',
    })
    .exactOptional(),
})

export type Acl = z.infer<typeof AclSchema>

export const PlaceSchema = z.object({
  address: z
    .object({
      formatted: z
        .string()
        .meta({ description: 'The formatted address for display.' })
        .exactOptional(),
    })
    .meta({ description: 'The physical address of the place.' })
    .exactOptional(),
  displayName: z.string().meta({ description: 'The display name of the place.' }).exactOptional(),
  id: z.string().meta({ description: 'The id of the place.' }).exactOptional(),
  kind: z
    .string()
    .default('plus#place')
    .meta({ description: 'Identifies this resource as a place. Value: "plus#place".' })
    .exactOptional(),
  position: z
    .object({
      latitude: z.number().meta({ description: 'The latitude of this position.' }).exactOptional(),
      longitude: z
        .number()
        .meta({ description: 'The longitude of this position.' })
        .exactOptional(),
    })
    .meta({ description: 'The position of the place.' })
    .exactOptional(),
})

export type Place = z.infer<typeof PlaceSchema>

export const ActivitySchema = z.object({
  access: AclSchema.meta({
    description: 'Identifies who has access to see this activity.',
  }).exactOptional(),
  actor: z
    .object({
      clientSpecificActorInfo: z
        .object({
          youtubeActorInfo: z
            .object({
              channelId: z
                .string()
                .meta({ description: 'ID of the YouTube channel owned by the Actor.' })
                .exactOptional(),
            })
            .meta({ description: 'Actor info specific to YouTube clients.' })
            .exactOptional(),
        })
        .meta({ description: 'Actor info specific to particular clients.' })
        .exactOptional(),
      displayName: z
        .string()
        .meta({ description: 'The name of the actor, suitable for display.' })
        .exactOptional(),
      id: z
        .string()
        .meta({ description: "The ID of the actor's Person resource." })
        .exactOptional(),
      image: z
        .object({
          url: z
            .string()
            .meta({
              description:
                "The URL of the actor's profile photo. To resize the image and crop it to a square, append the query string ?sz=x, where x is the dimension in pixels of each side.",
            })
            .exactOptional(),
        })
        .meta({ description: 'The image representation of the actor.' })
        .exactOptional(),
      name: z
        .object({
          familyName: z
            .string()
            .meta({ description: 'The family name ("last name") of the actor.' })
            .exactOptional(),
          givenName: z
            .string()
            .meta({ description: 'The given name ("first name") of the actor.' })
            .exactOptional(),
        })
        .meta({ description: 'An object representation of the individual components of name.' })
        .exactOptional(),
      url: z
        .string()
        .meta({ description: "The link to the actor's Google profile." })
        .exactOptional(),
      verification: z
        .object({
          adHocVerified: z
            .string()
            .meta({ description: 'Verification for one-time or manual processes.' })
            .exactOptional(),
        })
        .meta({ description: 'Verification status of actor.' })
        .exactOptional(),
    })
    .meta({ description: 'The person who performed this activity.' })
    .exactOptional(),
  address: z
    .string()
    .meta({ description: 'Street address where this activity occurred.' })
    .exactOptional(),
  annotation: z
    .string()
    .meta({
      description:
        'Additional content added by the person who shared this activity, applicable only when resharing an activity.',
    })
    .exactOptional(),
  crosspostSource: z
    .string()
    .meta({
      description:
        'If this activity is a crosspost from another system, this property specifies the ID of the original activity.',
    })
    .exactOptional(),
  etag: z
    .string()
    .meta({ description: 'ETag of this response for caching purposes.' })
    .exactOptional(),
  geocode: z
    .string()
    .meta({
      description:
        'Latitude and longitude where this activity occurred. Format is latitude followed by longitude, space separated.',
    })
    .exactOptional(),
  id: z.string().meta({ description: 'The ID of this activity.' }).exactOptional(),
  kind: z
    .string()
    .default('plus#activity')
    .meta({ description: 'Identifies this resource as an activity. Value: "plus#activity".' })
    .exactOptional(),
  location: PlaceSchema.meta({
    description: 'The location where this activity occurred.',
  }).exactOptional(),
  object: z
    .object({
      actor: z
        .object({
          clientSpecificActorInfo: z
            .object({
              youtubeActorInfo: z
                .object({
                  channelId: z
                    .string()
                    .meta({ description: 'ID of the YouTube channel owned by the Actor.' })
                    .exactOptional(),
                })
                .meta({ description: 'Actor info specific to YouTube clients.' })
                .exactOptional(),
            })
            .meta({ description: 'Actor info specific to particular clients.' })
            .exactOptional(),
          displayName: z
            .string()
            .meta({ description: "The original actor's name, which is suitable for display." })
            .exactOptional(),
          id: z.string().meta({ description: 'ID of the original actor.' }).exactOptional(),
          image: z
            .object({
              url: z
                .string()
                .meta({
                  description: 'A URL that points to a thumbnail photo of the original actor.',
                })
                .exactOptional(),
            })
            .meta({ description: 'The image representation of the original actor.' })
            .exactOptional(),
          url: z
            .string()
            .meta({ description: "A link to the original actor's Google profile." })
            .exactOptional(),
          verification: z
            .object({
              adHocVerified: z
                .string()
                .meta({ description: 'Verification for one-time or manual processes.' })
                .exactOptional(),
            })
            .meta({ description: 'Verification status of actor.' })
            .exactOptional(),
        })
        .meta({
          description:
            "If this activity's object is itself another activity, such as when a person reshares an activity, this property specifies the original activity's actor.",
        })
        .exactOptional(),
      attachments: z
        .array(
          z.object({
            content: z
              .string()
              .meta({
                description:
                  'If the attachment is an article, this property contains a snippet of text from the article. It can also include descriptions for other types.',
              })
              .exactOptional(),
            displayName: z
              .string()
              .meta({
                description:
                  'The title of the attachment, such as a photo caption or an article title.',
              })
              .exactOptional(),
            embed: z
              .object({
                type: z.string().meta({ description: 'Media type of the link.' }).exactOptional(),
                url: z.string().meta({ description: 'URL of the link.' }).exactOptional(),
              })
              .meta({ description: 'If the attachment is a video, the embeddable link.' })
              .exactOptional(),
            fullImage: z
              .object({
                height: z
                  .uint32()
                  .meta({ description: 'The height, in pixels, of the linked resource.' })
                  .exactOptional(),
                type: z.string().meta({ description: 'Media type of the link.' }).exactOptional(),
                url: z.string().meta({ description: 'URL of the image.' }).exactOptional(),
                width: z
                  .uint32()
                  .meta({ description: 'The width, in pixels, of the linked resource.' })
                  .exactOptional(),
              })
              .meta({ description: 'The full image URL for photo attachments.' })
              .exactOptional(),
            id: z.string().meta({ description: 'The ID of the attachment.' }).exactOptional(),
            image: z
              .object({
                height: z
                  .uint32()
                  .meta({ description: 'The height, in pixels, of the linked resource.' })
                  .exactOptional(),
                type: z.string().meta({ description: 'Media type of the link.' }).exactOptional(),
                url: z.string().meta({ description: 'Image URL.' }).exactOptional(),
                width: z
                  .uint32()
                  .meta({ description: 'The width, in pixels, of the linked resource.' })
                  .exactOptional(),
              })
              .meta({ description: 'The preview image for photos or videos.' })
              .exactOptional(),
            objectType: z
              .string()
              .meta({
                description:
                  'The type of media object. Possible values include, but are not limited to, the following values:  \n- "photo" - A photo. \n- "album" - A photo album. \n- "video" - A video. \n- "article" - An article, specified by a link.',
              })
              .exactOptional(),
            thumbnails: z
              .array(
                z.object({
                  description: z
                    .string()
                    .meta({ description: 'Potential name of the thumbnail.' })
                    .exactOptional(),
                  image: z
                    .object({
                      height: z
                        .uint32()
                        .meta({ description: 'The height, in pixels, of the linked resource.' })
                        .exactOptional(),
                      type: z
                        .string()
                        .meta({ description: 'Media type of the link.' })
                        .exactOptional(),
                      url: z.string().meta({ description: 'Image url.' }).exactOptional(),
                      width: z
                        .uint32()
                        .meta({ description: 'The width, in pixels, of the linked resource.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Image resource.' })
                    .exactOptional(),
                  url: z
                    .string()
                    .meta({ description: 'URL of the webpage containing the image.' })
                    .exactOptional(),
                }),
              )
              .meta({
                description:
                  'If the attachment is an album, this property is a list of potential additional thumbnails from the album.',
              })
              .exactOptional(),
            url: z
              .string()
              .meta({
                description: 'The link to the attachment, which should be of type text/html.',
              })
              .exactOptional(),
          }),
        )
        .meta({ description: 'The media objects attached to this activity.' })
        .exactOptional(),
      content: z
        .string()
        .meta({ description: 'The HTML-formatted content, which is suitable for display.' })
        .exactOptional(),
      id: z
        .string()
        .meta({
          description:
            'The ID of the object. When resharing an activity, this is the ID of the activity that is being reshared.',
        })
        .exactOptional(),
      objectType: z
        .string()
        .meta({
          description:
            'The type of the object. Possible values include, but are not limited to, the following values:  \n- "note" - Textual content. \n- "activity" - A Google+ activity.',
        })
        .exactOptional(),
      originalContent: z
        .string()
        .meta({
          description:
            'The content (text) as provided by the author, which is stored without any HTML formatting. When creating or updating an activity, this value must be supplied as plain text in the request.',
        })
        .exactOptional(),
      plusoners: z
        .object({
          selfLink: z
            .string()
            .meta({ description: "The URL for the collection of people who +1'd this activity." })
            .exactOptional(),
          totalItems: z
            .uint32()
            .meta({ description: "Total number of people who +1'd this activity." })
            .exactOptional(),
        })
        .meta({ description: "People who +1'd this activity." })
        .exactOptional(),
      replies: z
        .object({
          selfLink: z
            .string()
            .meta({
              description: 'The URL for the collection of comments in reply to this activity.',
            })
            .exactOptional(),
          totalItems: z
            .uint32()
            .meta({ description: 'Total number of comments on this activity.' })
            .exactOptional(),
        })
        .meta({ description: 'Comments in reply to this activity.' })
        .exactOptional(),
      resharers: z
        .object({
          selfLink: z
            .string()
            .meta({ description: 'The URL for the collection of resharers.' })
            .exactOptional(),
          totalItems: z
            .uint32()
            .meta({ description: 'Total number of people who reshared this activity.' })
            .exactOptional(),
        })
        .meta({ description: 'People who reshared this activity.' })
        .exactOptional(),
      url: z
        .string()
        .meta({ description: 'The URL that points to the linked resource.' })
        .exactOptional(),
    })
    .meta({ description: 'The object of this activity.' })
    .exactOptional(),
  placeId: z
    .string()
    .meta({ description: 'ID of the place where this activity occurred.' })
    .exactOptional(),
  placeName: z
    .string()
    .meta({ description: 'Name of the place where this activity occurred.' })
    .exactOptional(),
  provider: z
    .object({
      title: z.string().meta({ description: 'Name of the service provider.' }).exactOptional(),
    })
    .meta({ description: 'The service provider that initially published this activity.' })
    .exactOptional(),
  published: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The time at which this activity was initially published. Formatted as an RFC 3339 timestamp.',
    })
    .exactOptional(),
  radius: z
    .string()
    .meta({
      description:
        'Radius, in meters, of the region where this activity occurred, centered at the latitude and longitude identified in geocode.',
    })
    .exactOptional(),
  title: z.string().meta({ description: 'Title of this activity.' }).exactOptional(),
  updated: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The time at which this activity was last updated. Formatted as an RFC 3339 timestamp.',
    })
    .exactOptional(),
  url: z.string().meta({ description: 'The link to this activity.' }).exactOptional(),
  verb: z
    .string()
    .meta({
      description:
        'This activity\'s verb, which indicates the action that was performed. Possible values include, but are not limited to, the following values:  \n- "post" - Publish content to the stream. \n- "share" - Reshare an activity.',
    })
    .exactOptional(),
})

export type Activity = z.infer<typeof ActivitySchema>

export const ActivityFeedSchema = z.object({
  etag: z
    .string()
    .meta({ description: 'ETag of this response for caching purposes.' })
    .exactOptional(),
  id: z
    .string()
    .meta({ description: 'The ID of this collection of activities. Deprecated.' })
    .exactOptional(),
  items: z
    .array(ActivitySchema)
    .meta({ description: 'The activities in this page of results.' })
    .exactOptional(),
  kind: z
    .string()
    .default('plus#activityFeed')
    .meta({
      description:
        'Identifies this resource as a collection of activities. Value: "plus#activityFeed".',
    })
    .exactOptional(),
  nextLink: z
    .string()
    .meta({ description: 'Link to the next page of activities.' })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({
      description:
        'The continuation token, which is used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
    })
    .exactOptional(),
  selfLink: z.string().meta({ description: 'Link to this activity resource.' }).exactOptional(),
  title: z
    .string()
    .meta({
      description:
        'The title of this collection of activities, which is a truncated portion of the content.',
    })
    .exactOptional(),
  updated: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The time at which this collection of activities was last updated. Formatted as an RFC 3339 timestamp.',
    })
    .exactOptional(),
})

export type ActivityFeed = z.infer<typeof ActivityFeedSchema>

export const CommentSchema = z.object({
  actor: z
    .object({
      clientSpecificActorInfo: z
        .object({
          youtubeActorInfo: z
            .object({
              channelId: z
                .string()
                .meta({ description: 'ID of the YouTube channel owned by the Actor.' })
                .exactOptional(),
            })
            .meta({ description: 'Actor info specific to YouTube clients.' })
            .exactOptional(),
        })
        .meta({ description: 'Actor info specific to particular clients.' })
        .exactOptional(),
      displayName: z
        .string()
        .meta({ description: 'The name of this actor, suitable for display.' })
        .exactOptional(),
      id: z.string().meta({ description: 'The ID of the actor.' }).exactOptional(),
      image: z
        .object({
          url: z
            .string()
            .meta({
              description:
                "The URL of the actor's profile photo. To resize the image and crop it to a square, append the query string ?sz=x, where x is the dimension in pixels of each side.",
            })
            .exactOptional(),
        })
        .meta({ description: 'The image representation of this actor.' })
        .exactOptional(),
      url: z
        .string()
        .meta({ description: 'A link to the Person resource for this actor.' })
        .exactOptional(),
      verification: z
        .object({
          adHocVerified: z
            .string()
            .meta({ description: 'Verification for one-time or manual processes.' })
            .exactOptional(),
        })
        .meta({ description: 'Verification status of actor.' })
        .exactOptional(),
    })
    .meta({ description: 'The person who posted this comment.' })
    .exactOptional(),
  etag: z
    .string()
    .meta({ description: 'ETag of this response for caching purposes.' })
    .exactOptional(),
  id: z.string().meta({ description: 'The ID of this comment.' }).exactOptional(),
  inReplyTo: z
    .array(
      z.object({
        id: z.string().meta({ description: 'The ID of the activity.' }).exactOptional(),
        url: z.string().meta({ description: 'The URL of the activity.' }).exactOptional(),
      }),
    )
    .meta({ description: 'The activity this comment replied to.' })
    .exactOptional(),
  kind: z
    .string()
    .default('plus#comment')
    .meta({ description: 'Identifies this resource as a comment. Value: "plus#comment".' })
    .exactOptional(),
  object: z
    .object({
      content: z
        .string()
        .meta({ description: 'The HTML-formatted content, suitable for display.' })
        .exactOptional(),
      objectType: z
        .string()
        .default('comment')
        .meta({
          description:
            'The object type of this comment. Possible values are:  \n- "comment" - A comment in reply to an activity.',
        })
        .exactOptional(),
      originalContent: z
        .string()
        .meta({
          description:
            'The content (text) as provided by the author, stored without any HTML formatting. When creating or updating a comment, this value must be supplied as plain text in the request.',
        })
        .exactOptional(),
    })
    .meta({ description: 'The object of this comment.' })
    .exactOptional(),
  plusoners: z
    .object({
      totalItems: z
        .uint32()
        .meta({ description: "Total number of people who +1'd this comment." })
        .exactOptional(),
    })
    .meta({ description: "People who +1'd this comment." })
    .exactOptional(),
  published: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The time at which this comment was initially published. Formatted as an RFC 3339 timestamp.',
    })
    .exactOptional(),
  selfLink: z.string().meta({ description: 'Link to this comment resource.' }).exactOptional(),
  updated: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The time at which this comment was last updated. Formatted as an RFC 3339 timestamp.',
    })
    .exactOptional(),
  verb: z
    .string()
    .default('post')
    .meta({
      description:
        'This comment\'s verb, indicating what action was performed. Possible values are:  \n- "post" - Publish content to the stream.',
    })
    .exactOptional(),
})

export type Comment = z.infer<typeof CommentSchema>

export const CommentFeedSchema = z.object({
  etag: z
    .string()
    .meta({ description: 'ETag of this response for caching purposes.' })
    .exactOptional(),
  id: z.string().meta({ description: 'The ID of this collection of comments.' }).exactOptional(),
  items: z
    .array(CommentSchema)
    .meta({ description: 'The comments in this page of results.' })
    .exactOptional(),
  kind: z
    .string()
    .default('plus#commentFeed')
    .meta({
      description:
        'Identifies this resource as a collection of comments. Value: "plus#commentFeed".',
    })
    .exactOptional(),
  nextLink: z
    .string()
    .meta({ description: 'Link to the next page of activities.' })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({
      description:
        'The continuation token, which is used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
    })
    .exactOptional(),
  title: z
    .string()
    .meta({ description: 'The title of this collection of comments.' })
    .exactOptional(),
  updated: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The time at which this collection of comments was last updated. Formatted as an RFC 3339 timestamp.',
    })
    .exactOptional(),
})

export type CommentFeed = z.infer<typeof CommentFeedSchema>

export const PersonSchema = z.object({
  aboutMe: z.string().meta({ description: 'A short biography for this person.' }).exactOptional(),
  ageRange: z
    .object({
      max: z
        .int32()
        .meta({
          description:
            'The age range\'s upper bound, if any. Possible values include, but are not limited to, the following:  \n- "17" - for age 17 \n- "20" - for age 20',
        })
        .exactOptional(),
      min: z
        .int32()
        .meta({
          description:
            'The age range\'s lower bound, if any. Possible values include, but are not limited to, the following:  \n- "21" - for age 21 \n- "18" - for age 18',
        })
        .exactOptional(),
    })
    .meta({
      description:
        "The age range of the person. Valid ranges are 17 or younger, 18 to 20, and 21 or older. Age is determined from the user's birthday using Western age reckoning.",
    })
    .exactOptional(),
  birthday: z
    .string()
    .meta({ description: "The person's date of birth, represented as YYYY-MM-DD." })
    .exactOptional(),
  braggingRights: z
    .string()
    .meta({ description: 'The "bragging rights" line of this person.' })
    .exactOptional(),
  circledByCount: z
    .int32()
    .meta({
      description:
        'For followers who are visible, the number of people who have added this person or page to a circle.',
    })
    .exactOptional(),
  cover: z
    .object({
      coverInfo: z
        .object({
          leftImageOffset: z
            .int32()
            .meta({
              description:
                'The difference between the left position of the cover image and the actual displayed cover image. Only valid for banner layout.',
            })
            .exactOptional(),
          topImageOffset: z
            .int32()
            .meta({
              description:
                'The difference between the top position of the cover image and the actual displayed cover image. Only valid for banner layout.',
            })
            .exactOptional(),
        })
        .meta({ description: 'Extra information about the cover photo.' })
        .exactOptional(),
      coverPhoto: z
        .object({
          height: z.int32().meta({ description: 'The height of the image.' }).exactOptional(),
          url: z.string().meta({ description: 'The URL of the image.' }).exactOptional(),
          width: z.int32().meta({ description: 'The width of the image.' }).exactOptional(),
        })
        .meta({ description: "The person's primary cover image." })
        .exactOptional(),
      layout: z
        .string()
        .meta({
          description:
            'The layout of the cover art. Possible values include, but are not limited to, the following values:  \n- "banner" - One large image banner.',
        })
        .exactOptional(),
    })
    .meta({ description: 'The cover photo content.' })
    .exactOptional(),
  currentLocation: z
    .string()
    .meta({ description: '(this field is not currently used)' })
    .exactOptional(),
  displayName: z
    .string()
    .meta({ description: 'The name of this person, which is suitable for display.' })
    .exactOptional(),
  domain: z
    .string()
    .meta({
      description:
        "The hosted domain name for the user's Google Apps account. For instance, example.com. The plus.profile.emails.read or email scope is needed to get this domain name.",
    })
    .exactOptional(),
  emails: z
    .array(
      z.object({
        type: z
          .string()
          .meta({
            description:
              'The type of address. Possible values include, but are not limited to, the following values:  \n- "account" - Google account email address. \n- "home" - Home email address. \n- "work" - Work email address. \n- "other" - Other.',
          })
          .exactOptional(),
        value: z.string().meta({ description: 'The email address.' }).exactOptional(),
      }),
    )
    .meta({
      description:
        'A list of email addresses that this person has, including their Google account email address, and the public verified email addresses on their Google+ profile. The plus.profile.emails.read scope is needed to retrieve these email addresses, or the email scope can be used to retrieve just the Google account email address.',
    })
    .exactOptional(),
  etag: z
    .string()
    .meta({ description: 'ETag of this response for caching purposes.' })
    .exactOptional(),
  gender: z
    .string()
    .meta({
      description:
        'The person\'s gender. Possible values include, but are not limited to, the following values:  \n- "male" - Male gender. \n- "female" - Female gender. \n- "other" - Other.',
    })
    .exactOptional(),
  id: z.string().meta({ description: 'The ID of this person.' }).exactOptional(),
  image: z
    .object({
      isDefault: z
        .boolean()
        .meta({ description: "Whether the person's profile photo is the default one" })
        .exactOptional(),
      url: z
        .string()
        .meta({
          description:
            "The URL of the person's profile photo. To resize the image and crop it to a square, append the query string ?sz=x, where x is the dimension in pixels of each side.",
        })
        .exactOptional(),
    })
    .meta({ description: "The representation of the person's profile photo." })
    .exactOptional(),
  isPlusUser: z
    .boolean()
    .meta({ description: 'Whether this user has signed up for Google+.' })
    .exactOptional(),
  kind: z
    .string()
    .default('plus#person')
    .meta({ description: 'Identifies this resource as a person. Value: "plus#person".' })
    .exactOptional(),
  language: z
    .string()
    .meta({ description: "The user's preferred language for rendering." })
    .exactOptional(),
  name: z
    .object({
      familyName: z
        .string()
        .meta({ description: 'The family name (last name) of this person.' })
        .exactOptional(),
      formatted: z
        .string()
        .meta({
          description: 'The full name of this person, including middle names, suffixes, etc.',
        })
        .exactOptional(),
      givenName: z
        .string()
        .meta({ description: 'The given name (first name) of this person.' })
        .exactOptional(),
      honorificPrefix: z
        .string()
        .meta({ description: 'The honorific prefixes (such as "Dr." or "Mrs.") for this person.' })
        .exactOptional(),
      honorificSuffix: z
        .string()
        .meta({ description: 'The honorific suffixes (such as "Jr.") for this person.' })
        .exactOptional(),
      middleName: z
        .string()
        .meta({ description: 'The middle name of this person.' })
        .exactOptional(),
    })
    .meta({
      description: "An object representation of the individual components of a person's name.",
    })
    .exactOptional(),
  nickname: z.string().meta({ description: 'The nickname of this person.' }).exactOptional(),
  objectType: z
    .string()
    .meta({
      description:
        'Type of person within Google+. Possible values include, but are not limited to, the following values:  \n- "person" - represents an actual person. \n- "page" - represents a page.',
    })
    .exactOptional(),
  occupation: z.string().meta({ description: 'The occupation of this person.' }).exactOptional(),
  organizations: z
    .array(
      z.object({
        department: z
          .string()
          .meta({ description: 'The department within the organization. Deprecated.' })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description:
              "A short description of the person's role in this organization. Deprecated.",
          })
          .exactOptional(),
        endDate: z
          .string()
          .meta({ description: 'The date that the person left this organization.' })
          .exactOptional(),
        location: z
          .string()
          .meta({ description: 'The location of this organization. Deprecated.' })
          .exactOptional(),
        name: z.string().meta({ description: 'The name of the organization.' }).exactOptional(),
        primary: z
          .boolean()
          .meta({
            description:
              'If "true", indicates this organization is the person\'s primary one, which is typically interpreted as the current one.',
          })
          .exactOptional(),
        startDate: z
          .string()
          .meta({ description: 'The date that the person joined this organization.' })
          .exactOptional(),
        title: z
          .string()
          .meta({ description: "The person's job title or role within the organization." })
          .exactOptional(),
        type: z
          .string()
          .meta({
            description:
              'The type of organization. Possible values include, but are not limited to, the following values:  \n- "work" - Work. \n- "school" - School.',
          })
          .exactOptional(),
      }),
    )
    .meta({
      description: 'A list of current or past organizations with which this person is associated.',
    })
    .exactOptional(),
  placesLived: z
    .array(
      z.object({
        primary: z
          .boolean()
          .meta({
            description: 'If "true", this place of residence is this person\'s primary residence.',
          })
          .exactOptional(),
        value: z
          .string()
          .meta({
            description:
              'A place where this person has lived. For example: "Seattle, WA", "Near Toronto".',
          })
          .exactOptional(),
      }),
    )
    .meta({ description: 'A list of places where this person has lived.' })
    .exactOptional(),
  plusOneCount: z
    .int32()
    .meta({ description: "If a Google+ Page, the number of people who have +1'd this page." })
    .exactOptional(),
  relationshipStatus: z
    .string()
    .meta({
      description:
        'The person\'s relationship status. Possible values include, but are not limited to, the following values:  \n- "single" - Person is single. \n- "in_a_relationship" - Person is in a relationship. \n- "engaged" - Person is engaged. \n- "married" - Person is married. \n- "its_complicated" - The relationship is complicated. \n- "open_relationship" - Person is in an open relationship. \n- "widowed" - Person is widowed. \n- "in_domestic_partnership" - Person is in a domestic partnership. \n- "in_civil_union" - Person is in a civil union.',
    })
    .exactOptional(),
  skills: z.string().meta({ description: "The person's skills." }).exactOptional(),
  tagline: z
    .string()
    .meta({ description: 'The brief description (tagline) of this person.' })
    .exactOptional(),
  url: z.string().meta({ description: "The URL of this person's profile." }).exactOptional(),
  urls: z
    .array(
      z.object({
        label: z.string().meta({ description: 'The label of the URL.' }).exactOptional(),
        type: z
          .string()
          .meta({
            description:
              'The type of URL. Possible values include, but are not limited to, the following values:  \n- "otherProfile" - URL for another profile. \n- "contributor" - URL to a site for which this person is a contributor. \n- "website" - URL for this Google+ Page\'s primary website. \n- "other" - Other URL.',
          })
          .exactOptional(),
        value: z.string().meta({ description: 'The URL value.' }).exactOptional(),
      }),
    )
    .meta({ description: 'A list of URLs for this person.' })
    .exactOptional(),
  verified: z
    .boolean()
    .meta({ description: 'Whether the person or Google+ Page has been verified.' })
    .exactOptional(),
})

export type Person = z.infer<typeof PersonSchema>

export const PeopleFeedSchema = z.object({
  etag: z
    .string()
    .meta({ description: 'ETag of this response for caching purposes.' })
    .exactOptional(),
  items: z
    .array(PersonSchema)
    .meta({
      description:
        'The people in this page of results. Each item includes the id, displayName, image, and url for the person. To retrieve additional profile data, see the people.get method.',
    })
    .exactOptional(),
  kind: z
    .string()
    .default('plus#peopleFeed')
    .meta({
      description: 'Identifies this resource as a collection of people. Value: "plus#peopleFeed".',
    })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({
      description:
        'The continuation token, which is used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
    })
    .exactOptional(),
  selfLink: z.string().meta({ description: 'Link to this resource.' }).exactOptional(),
  title: z
    .string()
    .meta({ description: 'The title of this collection of people.' })
    .exactOptional(),
  totalItems: z
    .int32()
    .meta({
      description:
        'The total number of people available in this list. The number of people in a response might be smaller due to paging. This might not be set for all collections.',
    })
    .exactOptional(),
})

export type PeopleFeed = z.infer<typeof PeopleFeedSchema>

export const AltParamsSchema = z.literal('json')
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UserIpParamsSchema = z.string()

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

export const getActivitiesHandler = defineHandler({
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
    query: z.string(),
    language: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(20),
      )
      .exactOptional(),
    orderBy: z.enum(['best', 'recent']).exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ActivityFeedSchema,
})

export const getActivitiesActivityIdHandler = defineHandler({
  param: z.object({ activityId: z.string() }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
  }),
  response: ActivitySchema,
})

export const getActivitiesActivityIdCommentsHandler = defineHandler({
  param: z.object({ activityId: z.string() }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(500),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    sortOrder: z.enum(['ascending', 'descending']).exactOptional(),
  }),
  response: CommentFeedSchema,
})

export const getActivitiesActivityIdPeopleCollectionHandler = defineHandler({
  param: z.object({ activityId: z.string(), collection: z.enum(['plusoners', 'resharers']) }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: PeopleFeedSchema,
})

export const getCommentsCommentIdHandler = defineHandler({
  param: z.object({ commentId: z.string() }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
  }),
  response: CommentSchema,
})

export const getPeopleHandler = defineHandler({
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
    query: z.string(),
    language: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: PeopleFeedSchema,
})

export const getPeopleUserIdHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
  }),
  response: PersonSchema,
})

export const getPeopleUserIdActivitiesCollectionHandler = defineHandler({
  param: z.object({ userId: z.string(), collection: z.literal('public') }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ActivityFeedSchema,
})

export const getPeopleUserIdPeopleCollectionHandler = defineHandler({
  param: z.object({ userId: z.string(), collection: z.enum(['connected', 'visible']) }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    orderBy: z.enum(['alphabetical', 'best']).exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: PeopleFeedSchema,
})
