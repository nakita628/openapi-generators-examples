import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const PlusAclentryResourceSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A descriptive name for this entry. Suitable for display.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the entry. For entries of type "person" or "circle", this is the ID of the resource. For other types, this property is not set.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type of entry describing to whom access is granted. Possible values are:  \n- "person" - Access to an individual. \n- "circle" - Access to members of a circle. \n- "myCircles" - Access to members of all the person\'s circles. \n- "extendedCircles" - Access to members of all the person\'s circles, plus all of the people in their circles. \n- "domain" - Access to members of the person\'s Google Apps domain. \n- "public" - Access to anyone on the web.',
    }),
  ),
})

export type PlusAclentryResource = Schema.Schema.Type<typeof PlusAclentryResourceSchema>

export const AclSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Description of the access granted, suitable for display.',
    }),
  ),
  items: Schema.optionalKey(
    Schema.Array(PlusAclentryResourceSchema).annotate({
      description: 'The list of access entries.',
    }),
  ),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('plus#acl'))).annotate({
    description: 'Identifies this resource as a collection of access controls. Value: "plus#acl".',
  }),
})

export type Acl = Schema.Schema.Type<typeof AclSchema>

export const PlaceSchema = Schema.Struct({
  address: Schema.optionalKey(
    Schema.Struct({
      formatted: Schema.optionalKey(
        Schema.String.annotate({ description: 'The formatted address for display.' }),
      ),
    }).annotate({ description: 'The physical address of the place.' }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The display name of the place.' }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The id of the place.' })),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('plus#place'))).annotate({
    description: 'Identifies this resource as a place. Value: "plus#place".',
  }),
  position: Schema.optionalKey(
    Schema.Struct({
      latitude: Schema.optionalKey(
        Schema.Number.annotate({ description: 'The latitude of this position.' }),
      ),
      longitude: Schema.optionalKey(
        Schema.Number.annotate({ description: 'The longitude of this position.' }),
      ),
    }).annotate({ description: 'The position of the place.' }),
  ),
})

export type Place = Schema.Schema.Type<typeof PlaceSchema>

export const ActivitySchema = Schema.Struct({
  access: Schema.optionalKey(
    AclSchema.annotate({ description: 'Identifies who has access to see this activity.' }),
  ),
  actor: Schema.optionalKey(
    Schema.Struct({
      clientSpecificActorInfo: Schema.optionalKey(
        Schema.Struct({
          youtubeActorInfo: Schema.optionalKey(
            Schema.Struct({
              channelId: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'ID of the YouTube channel owned by the Actor.',
                }),
              ),
            }).annotate({ description: 'Actor info specific to YouTube clients.' }),
          ),
        }).annotate({ description: 'Actor info specific to particular clients.' }),
      ),
      displayName: Schema.optionalKey(
        Schema.String.annotate({ description: 'The name of the actor, suitable for display.' }),
      ),
      id: Schema.optionalKey(
        Schema.String.annotate({ description: "The ID of the actor's Person resource." }),
      ),
      image: Schema.optionalKey(
        Schema.Struct({
          url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The URL of the actor's profile photo. To resize the image and crop it to a square, append the query string ?sz=x, where x is the dimension in pixels of each side.",
            }),
          ),
        }).annotate({ description: 'The image representation of the actor.' }),
      ),
      name: Schema.optionalKey(
        Schema.Struct({
          familyName: Schema.optionalKey(
            Schema.String.annotate({ description: 'The family name ("last name") of the actor.' }),
          ),
          givenName: Schema.optionalKey(
            Schema.String.annotate({ description: 'The given name ("first name") of the actor.' }),
          ),
        }).annotate({
          description: 'An object representation of the individual components of name.',
        }),
      ),
      url: Schema.optionalKey(
        Schema.String.annotate({ description: "The link to the actor's Google profile." }),
      ),
      verification: Schema.optionalKey(
        Schema.Struct({
          adHocVerified: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Verification for one-time or manual processes.',
            }),
          ),
        }).annotate({ description: 'Verification status of actor.' }),
      ),
    }).annotate({ description: 'The person who performed this activity.' }),
  ),
  address: Schema.optionalKey(
    Schema.String.annotate({ description: 'Street address where this activity occurred.' }),
  ),
  annotation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Additional content added by the person who shared this activity, applicable only when resharing an activity.',
    }),
  ),
  crosspostSource: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If this activity is a crosspost from another system, this property specifies the ID of the original activity.',
    }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({ description: 'ETag of this response for caching purposes.' }),
  ),
  geocode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Latitude and longitude where this activity occurred. Format is latitude followed by longitude, space separated.',
    }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of this activity.' })),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('plus#activity'))).annotate({
    description: 'Identifies this resource as an activity. Value: "plus#activity".',
  }),
  location: Schema.optionalKey(
    PlaceSchema.annotate({ description: 'The location where this activity occurred.' }),
  ),
  object: Schema.optionalKey(
    Schema.Struct({
      actor: Schema.optionalKey(
        Schema.Struct({
          clientSpecificActorInfo: Schema.optionalKey(
            Schema.Struct({
              youtubeActorInfo: Schema.optionalKey(
                Schema.Struct({
                  channelId: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'ID of the YouTube channel owned by the Actor.',
                    }),
                  ),
                }).annotate({ description: 'Actor info specific to YouTube clients.' }),
              ),
            }).annotate({ description: 'Actor info specific to particular clients.' }),
          ),
          displayName: Schema.optionalKey(
            Schema.String.annotate({
              description: "The original actor's name, which is suitable for display.",
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({ description: 'ID of the original actor.' }),
          ),
          image: Schema.optionalKey(
            Schema.Struct({
              url: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'A URL that points to a thumbnail photo of the original actor.',
                }),
              ),
            }).annotate({ description: 'The image representation of the original actor.' }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description: "A link to the original actor's Google profile.",
            }),
          ),
          verification: Schema.optionalKey(
            Schema.Struct({
              adHocVerified: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Verification for one-time or manual processes.',
                }),
              ),
            }).annotate({ description: 'Verification status of actor.' }),
          ),
        }).annotate({
          description:
            "If this activity's object is itself another activity, such as when a person reshares an activity, this property specifies the original activity's actor.",
        }),
      ),
      attachments: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            content: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'If the attachment is an article, this property contains a snippet of text from the article. It can also include descriptions for other types.',
              }),
            ),
            displayName: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The title of the attachment, such as a photo caption or an article title.',
              }),
            ),
            embed: Schema.optionalKey(
              Schema.Struct({
                type: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Media type of the link.' }),
                ),
                url: Schema.optionalKey(
                  Schema.String.annotate({ description: 'URL of the link.' }),
                ),
              }).annotate({ description: 'If the attachment is a video, the embeddable link.' }),
            ),
            fullImage: Schema.optionalKey(
              Schema.Struct({
                height: Schema.optionalKey(
                  Schema.Number.check(Schema.isUint32()).annotate({
                    description: 'The height, in pixels, of the linked resource.',
                  }),
                ),
                type: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Media type of the link.' }),
                ),
                url: Schema.optionalKey(
                  Schema.String.annotate({ description: 'URL of the image.' }),
                ),
                width: Schema.optionalKey(
                  Schema.Number.check(Schema.isUint32()).annotate({
                    description: 'The width, in pixels, of the linked resource.',
                  }),
                ),
              }).annotate({ description: 'The full image URL for photo attachments.' }),
            ),
            id: Schema.optionalKey(
              Schema.String.annotate({ description: 'The ID of the attachment.' }),
            ),
            image: Schema.optionalKey(
              Schema.Struct({
                height: Schema.optionalKey(
                  Schema.Number.check(Schema.isUint32()).annotate({
                    description: 'The height, in pixels, of the linked resource.',
                  }),
                ),
                type: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Media type of the link.' }),
                ),
                url: Schema.optionalKey(Schema.String.annotate({ description: 'Image URL.' })),
                width: Schema.optionalKey(
                  Schema.Number.check(Schema.isUint32()).annotate({
                    description: 'The width, in pixels, of the linked resource.',
                  }),
                ),
              }).annotate({ description: 'The preview image for photos or videos.' }),
            ),
            objectType: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The type of media object. Possible values include, but are not limited to, the following values:  \n- "photo" - A photo. \n- "album" - A photo album. \n- "video" - A video. \n- "article" - An article, specified by a link.',
              }),
            ),
            thumbnails: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  description: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Potential name of the thumbnail.' }),
                  ),
                  image: Schema.optionalKey(
                    Schema.Struct({
                      height: Schema.optionalKey(
                        Schema.Number.check(Schema.isUint32()).annotate({
                          description: 'The height, in pixels, of the linked resource.',
                        }),
                      ),
                      type: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Media type of the link.' }),
                      ),
                      url: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Image url.' }),
                      ),
                      width: Schema.optionalKey(
                        Schema.Number.check(Schema.isUint32()).annotate({
                          description: 'The width, in pixels, of the linked resource.',
                        }),
                      ),
                    }).annotate({ description: 'Image resource.' }),
                  ),
                  url: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'URL of the webpage containing the image.',
                    }),
                  ),
                }),
              ).annotate({
                description:
                  'If the attachment is an album, this property is a list of potential additional thumbnails from the album.',
              }),
            ),
            url: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The link to the attachment, which should be of type text/html.',
              }),
            ),
          }),
        ).annotate({ description: 'The media objects attached to this activity.' }),
      ),
      content: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The HTML-formatted content, which is suitable for display.',
        }),
      ),
      id: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The ID of the object. When resharing an activity, this is the ID of the activity that is being reshared.',
        }),
      ),
      objectType: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The type of the object. Possible values include, but are not limited to, the following values:  \n- "note" - Textual content. \n- "activity" - A Google+ activity.',
        }),
      ),
      originalContent: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The content (text) as provided by the author, which is stored without any HTML formatting. When creating or updating an activity, this value must be supplied as plain text in the request.',
        }),
      ),
      plusoners: Schema.optionalKey(
        Schema.Struct({
          selfLink: Schema.optionalKey(
            Schema.String.annotate({
              description: "The URL for the collection of people who +1'd this activity.",
            }),
          ),
          totalItems: Schema.optionalKey(
            Schema.Number.check(Schema.isUint32()).annotate({
              description: "Total number of people who +1'd this activity.",
            }),
          ),
        }).annotate({ description: "People who +1'd this activity." }),
      ),
      replies: Schema.optionalKey(
        Schema.Struct({
          selfLink: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The URL for the collection of comments in reply to this activity.',
            }),
          ),
          totalItems: Schema.optionalKey(
            Schema.Number.check(Schema.isUint32()).annotate({
              description: 'Total number of comments on this activity.',
            }),
          ),
        }).annotate({ description: 'Comments in reply to this activity.' }),
      ),
      resharers: Schema.optionalKey(
        Schema.Struct({
          selfLink: Schema.optionalKey(
            Schema.String.annotate({ description: 'The URL for the collection of resharers.' }),
          ),
          totalItems: Schema.optionalKey(
            Schema.Number.check(Schema.isUint32()).annotate({
              description: 'Total number of people who reshared this activity.',
            }),
          ),
        }).annotate({ description: 'People who reshared this activity.' }),
      ),
      url: Schema.optionalKey(
        Schema.String.annotate({ description: 'The URL that points to the linked resource.' }),
      ),
    }).annotate({ description: 'The object of this activity.' }),
  ),
  placeId: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID of the place where this activity occurred.' }),
  ),
  placeName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the place where this activity occurred.' }),
  ),
  provider: Schema.optionalKey(
    Schema.Struct({
      title: Schema.optionalKey(
        Schema.String.annotate({ description: 'Name of the service provider.' }),
      ),
    }).annotate({ description: 'The service provider that initially published this activity.' }),
  ),
  published: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The time at which this activity was initially published. Formatted as an RFC 3339 timestamp.',
    }),
  ),
  radius: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Radius, in meters, of the region where this activity occurred, centered at the latitude and longitude identified in geocode.',
    }),
  ),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'Title of this activity.' })),
  updated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The time at which this activity was last updated. Formatted as an RFC 3339 timestamp.',
    }),
  ),
  url: Schema.optionalKey(Schema.String.annotate({ description: 'The link to this activity.' })),
  verb: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This activity\'s verb, which indicates the action that was performed. Possible values include, but are not limited to, the following values:  \n- "post" - Publish content to the stream. \n- "share" - Reshare an activity.',
    }),
  ),
})

export type Activity = Schema.Schema.Type<typeof ActivitySchema>

export const ActivityFeedSchema = Schema.Struct({
  etag: Schema.optionalKey(
    Schema.String.annotate({ description: 'ETag of this response for caching purposes.' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of this collection of activities. Deprecated.' }),
  ),
  items: Schema.optionalKey(
    Schema.Array(ActivitySchema).annotate({
      description: 'The activities in this page of results.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('plus#activityFeed')),
  ).annotate({
    description:
      'Identifies this resource as a collection of activities. Value: "plus#activityFeed".',
  }),
  nextLink: Schema.optionalKey(
    Schema.String.annotate({ description: 'Link to the next page of activities.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The continuation token, which is used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
    }),
  ),
  selfLink: Schema.optionalKey(
    Schema.String.annotate({ description: 'Link to this activity resource.' }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The title of this collection of activities, which is a truncated portion of the content.',
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The time at which this collection of activities was last updated. Formatted as an RFC 3339 timestamp.',
    }),
  ),
})

export type ActivityFeed = Schema.Schema.Type<typeof ActivityFeedSchema>

export const CommentSchema = Schema.Struct({
  actor: Schema.optionalKey(
    Schema.Struct({
      clientSpecificActorInfo: Schema.optionalKey(
        Schema.Struct({
          youtubeActorInfo: Schema.optionalKey(
            Schema.Struct({
              channelId: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'ID of the YouTube channel owned by the Actor.',
                }),
              ),
            }).annotate({ description: 'Actor info specific to YouTube clients.' }),
          ),
        }).annotate({ description: 'Actor info specific to particular clients.' }),
      ),
      displayName: Schema.optionalKey(
        Schema.String.annotate({ description: 'The name of this actor, suitable for display.' }),
      ),
      id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the actor.' })),
      image: Schema.optionalKey(
        Schema.Struct({
          url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The URL of the actor's profile photo. To resize the image and crop it to a square, append the query string ?sz=x, where x is the dimension in pixels of each side.",
            }),
          ),
        }).annotate({ description: 'The image representation of this actor.' }),
      ),
      url: Schema.optionalKey(
        Schema.String.annotate({ description: 'A link to the Person resource for this actor.' }),
      ),
      verification: Schema.optionalKey(
        Schema.Struct({
          adHocVerified: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Verification for one-time or manual processes.',
            }),
          ),
        }).annotate({ description: 'Verification status of actor.' }),
      ),
    }).annotate({ description: 'The person who posted this comment.' }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({ description: 'ETag of this response for caching purposes.' }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of this comment.' })),
  inReplyTo: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the activity.' })),
        url: Schema.optionalKey(
          Schema.String.annotate({ description: 'The URL of the activity.' }),
        ),
      }),
    ).annotate({ description: 'The activity this comment replied to.' }),
  ),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('plus#comment'))).annotate({
    description: 'Identifies this resource as a comment. Value: "plus#comment".',
  }),
  object: Schema.Struct({
    content: Schema.optionalKey(
      Schema.String.annotate({ description: 'The HTML-formatted content, suitable for display.' }),
    ),
    objectType: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('comment'))).annotate({
      description:
        'The object type of this comment. Possible values are:  \n- "comment" - A comment in reply to an activity.',
    }),
    originalContent: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The content (text) as provided by the author, stored without any HTML formatting. When creating or updating a comment, this value must be supplied as plain text in the request.',
      }),
    ),
  }).annotate({ description: 'The object of this comment.' }),
  plusoners: Schema.optionalKey(
    Schema.Struct({
      totalItems: Schema.optionalKey(
        Schema.Number.check(Schema.isUint32()).annotate({
          description: "Total number of people who +1'd this comment.",
        }),
      ),
    }).annotate({ description: "People who +1'd this comment." }),
  ),
  published: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The time at which this comment was initially published. Formatted as an RFC 3339 timestamp.',
    }),
  ),
  selfLink: Schema.optionalKey(
    Schema.String.annotate({ description: 'Link to this comment resource.' }),
  ),
  updated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The time at which this comment was last updated. Formatted as an RFC 3339 timestamp.',
    }),
  ),
  verb: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('post'))).annotate({
    description:
      'This comment\'s verb, indicating what action was performed. Possible values are:  \n- "post" - Publish content to the stream.',
  }),
})

export type Comment = Schema.Schema.Type<typeof CommentSchema>

export const CommentFeedSchema = Schema.Struct({
  etag: Schema.optionalKey(
    Schema.String.annotate({ description: 'ETag of this response for caching purposes.' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of this collection of comments.' }),
  ),
  items: Schema.optionalKey(
    Schema.Array(CommentSchema).annotate({ description: 'The comments in this page of results.' }),
  ),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('plus#commentFeed'))).annotate(
    {
      description:
        'Identifies this resource as a collection of comments. Value: "plus#commentFeed".',
    },
  ),
  nextLink: Schema.optionalKey(
    Schema.String.annotate({ description: 'Link to the next page of activities.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The continuation token, which is used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'The title of this collection of comments.' }),
  ),
  updated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The time at which this collection of comments was last updated. Formatted as an RFC 3339 timestamp.',
    }),
  ),
})

export type CommentFeed = Schema.Schema.Type<typeof CommentFeedSchema>

export const PersonSchema = Schema.Struct({
  aboutMe: Schema.optionalKey(
    Schema.String.annotate({ description: 'A short biography for this person.' }),
  ),
  ageRange: Schema.optionalKey(
    Schema.Struct({
      max: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description:
            'The age range\'s upper bound, if any. Possible values include, but are not limited to, the following:  \n- "17" - for age 17 \n- "20" - for age 20',
        }),
      ),
      min: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description:
            'The age range\'s lower bound, if any. Possible values include, but are not limited to, the following:  \n- "21" - for age 21 \n- "18" - for age 18',
        }),
      ),
    }).annotate({
      description:
        "The age range of the person. Valid ranges are 17 or younger, 18 to 20, and 21 or older. Age is determined from the user's birthday using Western age reckoning.",
    }),
  ),
  birthday: Schema.optionalKey(
    Schema.String.annotate({
      description: "The person's date of birth, represented as YYYY-MM-DD.",
    }),
  ),
  braggingRights: Schema.optionalKey(
    Schema.String.annotate({ description: 'The "bragging rights" line of this person.' }),
  ),
  circledByCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'For followers who are visible, the number of people who have added this person or page to a circle.',
    }),
  ),
  cover: Schema.optionalKey(
    Schema.Struct({
      coverInfo: Schema.optionalKey(
        Schema.Struct({
          leftImageOffset: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'The difference between the left position of the cover image and the actual displayed cover image. Only valid for banner layout.',
            }),
          ),
          topImageOffset: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'The difference between the top position of the cover image and the actual displayed cover image. Only valid for banner layout.',
            }),
          ),
        }).annotate({ description: 'Extra information about the cover photo.' }),
      ),
      coverPhoto: Schema.optionalKey(
        Schema.Struct({
          height: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'The height of the image.',
            }),
          ),
          url: Schema.optionalKey(Schema.String.annotate({ description: 'The URL of the image.' })),
          width: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'The width of the image.',
            }),
          ),
        }).annotate({ description: "The person's primary cover image." }),
      ),
      layout: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The layout of the cover art. Possible values include, but are not limited to, the following values:  \n- "banner" - One large image banner.',
        }),
      ),
    }).annotate({ description: 'The cover photo content.' }),
  ),
  currentLocation: Schema.optionalKey(
    Schema.String.annotate({ description: '(this field is not currently used)' }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of this person, which is suitable for display.',
    }),
  ),
  domain: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The hosted domain name for the user's Google Apps account. For instance, example.com. The plus.profile.emails.read or email scope is needed to get this domain name.",
    }),
  ),
  emails: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        type: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The type of address. Possible values include, but are not limited to, the following values:  \n- "account" - Google account email address. \n- "home" - Home email address. \n- "work" - Work email address. \n- "other" - Other.',
          }),
        ),
        value: Schema.optionalKey(Schema.String.annotate({ description: 'The email address.' })),
      }),
    ).annotate({
      description:
        'A list of email addresses that this person has, including their Google account email address, and the public verified email addresses on their Google+ profile. The plus.profile.emails.read scope is needed to retrieve these email addresses, or the email scope can be used to retrieve just the Google account email address.',
    }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({ description: 'ETag of this response for caching purposes.' }),
  ),
  gender: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The person\'s gender. Possible values include, but are not limited to, the following values:  \n- "male" - Male gender. \n- "female" - Female gender. \n- "other" - Other.',
    }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of this person.' })),
  image: Schema.optionalKey(
    Schema.Struct({
      isDefault: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: "Whether the person's profile photo is the default one",
        }),
      ),
      url: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The URL of the person's profile photo. To resize the image and crop it to a square, append the query string ?sz=x, where x is the dimension in pixels of each side.",
        }),
      ),
    }).annotate({ description: "The representation of the person's profile photo." }),
  ),
  isPlusUser: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this user has signed up for Google+.' }),
  ),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('plus#person'))).annotate({
    description: 'Identifies this resource as a person. Value: "plus#person".',
  }),
  language: Schema.optionalKey(
    Schema.String.annotate({ description: "The user's preferred language for rendering." }),
  ),
  name: Schema.optionalKey(
    Schema.Struct({
      familyName: Schema.optionalKey(
        Schema.String.annotate({ description: 'The family name (last name) of this person.' }),
      ),
      formatted: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The full name of this person, including middle names, suffixes, etc.',
        }),
      ),
      givenName: Schema.optionalKey(
        Schema.String.annotate({ description: 'The given name (first name) of this person.' }),
      ),
      honorificPrefix: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The honorific prefixes (such as "Dr." or "Mrs.") for this person.',
        }),
      ),
      honorificSuffix: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The honorific suffixes (such as "Jr.") for this person.',
        }),
      ),
      middleName: Schema.optionalKey(
        Schema.String.annotate({ description: 'The middle name of this person.' }),
      ),
    }).annotate({
      description: "An object representation of the individual components of a person's name.",
    }),
  ),
  nickname: Schema.optionalKey(
    Schema.String.annotate({ description: 'The nickname of this person.' }),
  ),
  objectType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Type of person within Google+. Possible values include, but are not limited to, the following values:  \n- "person" - represents an actual person. \n- "page" - represents a page.',
    }),
  ),
  occupation: Schema.optionalKey(
    Schema.String.annotate({ description: 'The occupation of this person.' }),
  ),
  organizations: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        department: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The department within the organization. Deprecated.',
          }),
        ),
        description: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "A short description of the person's role in this organization. Deprecated.",
          }),
        ),
        endDate: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The date that the person left this organization.',
          }),
        ),
        location: Schema.optionalKey(
          Schema.String.annotate({ description: 'The location of this organization. Deprecated.' }),
        ),
        name: Schema.optionalKey(
          Schema.String.annotate({ description: 'The name of the organization.' }),
        ),
        primary: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'If "true", indicates this organization is the person\'s primary one, which is typically interpreted as the current one.',
          }),
        ),
        startDate: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The date that the person joined this organization.',
          }),
        ),
        title: Schema.optionalKey(
          Schema.String.annotate({
            description: "The person's job title or role within the organization.",
          }),
        ),
        type: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The type of organization. Possible values include, but are not limited to, the following values:  \n- "work" - Work. \n- "school" - School.',
          }),
        ),
      }),
    ).annotate({
      description: 'A list of current or past organizations with which this person is associated.',
    }),
  ),
  placesLived: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        primary: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'If "true", this place of residence is this person\'s primary residence.',
          }),
        ),
        value: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'A place where this person has lived. For example: "Seattle, WA", "Near Toronto".',
          }),
        ),
      }),
    ).annotate({ description: 'A list of places where this person has lived.' }),
  ),
  plusOneCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: "If a Google+ Page, the number of people who have +1'd this page.",
    }),
  ),
  relationshipStatus: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The person\'s relationship status. Possible values include, but are not limited to, the following values:  \n- "single" - Person is single. \n- "in_a_relationship" - Person is in a relationship. \n- "engaged" - Person is engaged. \n- "married" - Person is married. \n- "its_complicated" - The relationship is complicated. \n- "open_relationship" - Person is in an open relationship. \n- "widowed" - Person is widowed. \n- "in_domestic_partnership" - Person is in a domestic partnership. \n- "in_civil_union" - Person is in a civil union.',
    }),
  ),
  skills: Schema.optionalKey(Schema.String.annotate({ description: "The person's skills." })),
  tagline: Schema.optionalKey(
    Schema.String.annotate({ description: 'The brief description (tagline) of this person.' }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({ description: "The URL of this person's profile." }),
  ),
  urls: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        label: Schema.optionalKey(Schema.String.annotate({ description: 'The label of the URL.' })),
        type: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The type of URL. Possible values include, but are not limited to, the following values:  \n- "otherProfile" - URL for another profile. \n- "contributor" - URL to a site for which this person is a contributor. \n- "website" - URL for this Google+ Page\'s primary website. \n- "other" - Other URL.',
          }),
        ),
        value: Schema.optionalKey(Schema.String.annotate({ description: 'The URL value.' })),
      }),
    ).annotate({ description: 'A list of URLs for this person.' }),
  ),
  verified: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the person or Google+ Page has been verified.',
    }),
  ),
})

export type Person = Schema.Schema.Type<typeof PersonSchema>

export const PeopleFeedSchema = Schema.Struct({
  etag: Schema.optionalKey(
    Schema.String.annotate({ description: 'ETag of this response for caching purposes.' }),
  ),
  items: Schema.optionalKey(
    Schema.Array(PersonSchema).annotate({
      description:
        'The people in this page of results. Each item includes the id, displayName, image, and url for the person. To retrieve additional profile data, see the people.get method.',
    }),
  ),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('plus#peopleFeed'))).annotate({
    description: 'Identifies this resource as a collection of people. Value: "plus#peopleFeed".',
  }),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The continuation token, which is used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
    }),
  ),
  selfLink: Schema.optionalKey(Schema.String.annotate({ description: 'Link to this resource.' })),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'The title of this collection of people.' }),
  ),
  totalItems: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The total number of people available in this list. The number of people in a response might be smaller due to paging. This might not be set for all collections.',
    }),
  ),
})

export type PeopleFeed = Schema.Schema.Type<typeof PeopleFeedSchema>

export const AltParamsSchema = Schema.Literal('json')
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UserIpParamsSchema = Schema.String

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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      query: Schema.String,
      language: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(20)),
      ),
      orderBy: Schema.optionalKey(Schema.Literals(['best', 'recent'])),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ActivityFeedSchema),
})

export const getActivitiesActivityIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ activityId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ActivitySchema),
})

export const getActivitiesActivityIdCommentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ activityId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(500)),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      sortOrder: Schema.optionalKey(Schema.Literals(['ascending', 'descending'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(CommentFeedSchema),
})

export const getActivitiesActivityIdPeopleCollectionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      activityId: Schema.String,
      collection: Schema.Literals(['plusoners', 'resharers']),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PeopleFeedSchema),
})

export const getCommentsCommentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ commentId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(CommentSchema),
})

export const getPeopleHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      query: Schema.String,
      language: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(50)),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PeopleFeedSchema),
})

export const getPeopleUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PersonSchema),
})

export const getPeopleUserIdActivitiesCollectionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ userId: Schema.String, collection: Schema.Literal('public') }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ActivityFeedSchema),
})

export const getPeopleUserIdPeopleCollectionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ userId: Schema.String, collection: Schema.Literals(['connected', 'visible']) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      orderBy: Schema.optionalKey(Schema.Literals(['alphabetical', 'best'])),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PeopleFeedSchema),
})
