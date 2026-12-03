import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const PlusAclentryResourceSchema = v.partial(
  v.object({
    displayName: v.pipe(
      v.string(),
      v.description('A descriptive name for this entry. Suitable for display.'),
    ),
    id: v.pipe(
      v.string(),
      v.description(
        'The ID of the entry. For entries of type "person" or "circle", this is the ID of the resource. For other types, this property is not set.',
      ),
    ),
    type: v.pipe(
      v.string(),
      v.description(
        'The type of entry describing to whom access is granted. Possible values are:  \n- "person" - Access to an individual. \n- "circle" - Access to members of a circle. \n- "myCircles" - Access to members of all the person\'s circles. \n- "extendedCircles" - Access to members of all the person\'s circles, plus all of the people in their circles. \n- "domain" - Access to members of the person\'s Google Apps domain. \n- "public" - Access to anyone on the web.',
      ),
    ),
  }),
)

export type PlusAclentryResource = v.InferOutput<typeof PlusAclentryResourceSchema>

export const AclSchema = v.object({
  description: v.optional(
    v.pipe(v.string(), v.description('Description of the access granted, suitable for display.')),
  ),
  items: v.optional(
    v.pipe(v.array(PlusAclentryResourceSchema), v.description('The list of access entries.')),
  ),
  kind: v.pipe(
    v.optional(v.string(), 'plus#acl'),
    v.description(
      'Identifies this resource as a collection of access controls. Value: "plus#acl".',
    ),
  ),
})

export type Acl = v.InferOutput<typeof AclSchema>

export const PlaceSchema = v.object({
  address: v.optional(
    v.pipe(
      v.partial(
        v.object({
          formatted: v.pipe(v.string(), v.description('The formatted address for display.')),
        }),
      ),
      v.description('The physical address of the place.'),
    ),
  ),
  displayName: v.optional(v.pipe(v.string(), v.description('The display name of the place.'))),
  id: v.optional(v.pipe(v.string(), v.description('The id of the place.'))),
  kind: v.pipe(
    v.optional(v.string(), 'plus#place'),
    v.description('Identifies this resource as a place. Value: "plus#place".'),
  ),
  position: v.optional(
    v.pipe(
      v.partial(
        v.object({
          latitude: v.pipe(v.number(), v.description('The latitude of this position.')),
          longitude: v.pipe(v.number(), v.description('The longitude of this position.')),
        }),
      ),
      v.description('The position of the place.'),
    ),
  ),
})

export type Place = v.InferOutput<typeof PlaceSchema>

export const ActivitySchema = v.object({
  access: v.optional(
    v.pipe(AclSchema, v.description('Identifies who has access to see this activity.')),
  ),
  actor: v.optional(
    v.pipe(
      v.partial(
        v.object({
          clientSpecificActorInfo: v.pipe(
            v.partial(
              v.object({
                youtubeActorInfo: v.pipe(
                  v.partial(
                    v.object({
                      channelId: v.pipe(
                        v.string(),
                        v.description('ID of the YouTube channel owned by the Actor.'),
                      ),
                    }),
                  ),
                  v.description('Actor info specific to YouTube clients.'),
                ),
              }),
            ),
            v.description('Actor info specific to particular clients.'),
          ),
          displayName: v.pipe(
            v.string(),
            v.description('The name of the actor, suitable for display.'),
          ),
          id: v.pipe(v.string(), v.description("The ID of the actor's Person resource.")),
          image: v.pipe(
            v.partial(
              v.object({
                url: v.pipe(
                  v.string(),
                  v.description(
                    "The URL of the actor's profile photo. To resize the image and crop it to a square, append the query string ?sz=x, where x is the dimension in pixels of each side.",
                  ),
                ),
              }),
            ),
            v.description('The image representation of the actor.'),
          ),
          name: v.pipe(
            v.partial(
              v.object({
                familyName: v.pipe(
                  v.string(),
                  v.description('The family name ("last name") of the actor.'),
                ),
                givenName: v.pipe(
                  v.string(),
                  v.description('The given name ("first name") of the actor.'),
                ),
              }),
            ),
            v.description('An object representation of the individual components of name.'),
          ),
          url: v.pipe(v.string(), v.description("The link to the actor's Google profile.")),
          verification: v.pipe(
            v.partial(
              v.object({
                adHocVerified: v.pipe(
                  v.string(),
                  v.description('Verification for one-time or manual processes.'),
                ),
              }),
            ),
            v.description('Verification status of actor.'),
          ),
        }),
      ),
      v.description('The person who performed this activity.'),
    ),
  ),
  address: v.optional(
    v.pipe(v.string(), v.description('Street address where this activity occurred.')),
  ),
  annotation: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Additional content added by the person who shared this activity, applicable only when resharing an activity.',
      ),
    ),
  ),
  crosspostSource: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'If this activity is a crosspost from another system, this property specifies the ID of the original activity.',
      ),
    ),
  ),
  etag: v.optional(
    v.pipe(v.string(), v.description('ETag of this response for caching purposes.')),
  ),
  geocode: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Latitude and longitude where this activity occurred. Format is latitude followed by longitude, space separated.',
      ),
    ),
  ),
  id: v.optional(v.pipe(v.string(), v.description('The ID of this activity.'))),
  kind: v.pipe(
    v.optional(v.string(), 'plus#activity'),
    v.description('Identifies this resource as an activity. Value: "plus#activity".'),
  ),
  location: v.optional(
    v.pipe(PlaceSchema, v.description('The location where this activity occurred.')),
  ),
  object: v.optional(
    v.pipe(
      v.partial(
        v.object({
          actor: v.pipe(
            v.partial(
              v.object({
                clientSpecificActorInfo: v.pipe(
                  v.partial(
                    v.object({
                      youtubeActorInfo: v.pipe(
                        v.partial(
                          v.object({
                            channelId: v.pipe(
                              v.string(),
                              v.description('ID of the YouTube channel owned by the Actor.'),
                            ),
                          }),
                        ),
                        v.description('Actor info specific to YouTube clients.'),
                      ),
                    }),
                  ),
                  v.description('Actor info specific to particular clients.'),
                ),
                displayName: v.pipe(
                  v.string(),
                  v.description("The original actor's name, which is suitable for display."),
                ),
                id: v.pipe(v.string(), v.description('ID of the original actor.')),
                image: v.pipe(
                  v.partial(
                    v.object({
                      url: v.pipe(
                        v.string(),
                        v.description(
                          'A URL that points to a thumbnail photo of the original actor.',
                        ),
                      ),
                    }),
                  ),
                  v.description('The image representation of the original actor.'),
                ),
                url: v.pipe(
                  v.string(),
                  v.description("A link to the original actor's Google profile."),
                ),
                verification: v.pipe(
                  v.partial(
                    v.object({
                      adHocVerified: v.pipe(
                        v.string(),
                        v.description('Verification for one-time or manual processes.'),
                      ),
                    }),
                  ),
                  v.description('Verification status of actor.'),
                ),
              }),
            ),
            v.description(
              "If this activity's object is itself another activity, such as when a person reshares an activity, this property specifies the original activity's actor.",
            ),
          ),
          attachments: v.pipe(
            v.array(
              v.partial(
                v.object({
                  content: v.pipe(
                    v.string(),
                    v.description(
                      'If the attachment is an article, this property contains a snippet of text from the article. It can also include descriptions for other types.',
                    ),
                  ),
                  displayName: v.pipe(
                    v.string(),
                    v.description(
                      'The title of the attachment, such as a photo caption or an article title.',
                    ),
                  ),
                  embed: v.pipe(
                    v.partial(
                      v.object({
                        type: v.pipe(v.string(), v.description('Media type of the link.')),
                        url: v.pipe(v.string(), v.description('URL of the link.')),
                      }),
                    ),
                    v.description('If the attachment is a video, the embeddable link.'),
                  ),
                  fullImage: v.pipe(
                    v.partial(
                      v.object({
                        height: v.pipe(
                          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
                          v.description('The height, in pixels, of the linked resource.'),
                        ),
                        type: v.pipe(v.string(), v.description('Media type of the link.')),
                        url: v.pipe(v.string(), v.description('URL of the image.')),
                        width: v.pipe(
                          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
                          v.description('The width, in pixels, of the linked resource.'),
                        ),
                      }),
                    ),
                    v.description('The full image URL for photo attachments.'),
                  ),
                  id: v.pipe(v.string(), v.description('The ID of the attachment.')),
                  image: v.pipe(
                    v.partial(
                      v.object({
                        height: v.pipe(
                          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
                          v.description('The height, in pixels, of the linked resource.'),
                        ),
                        type: v.pipe(v.string(), v.description('Media type of the link.')),
                        url: v.pipe(v.string(), v.description('Image URL.')),
                        width: v.pipe(
                          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
                          v.description('The width, in pixels, of the linked resource.'),
                        ),
                      }),
                    ),
                    v.description('The preview image for photos or videos.'),
                  ),
                  objectType: v.pipe(
                    v.string(),
                    v.description(
                      'The type of media object. Possible values include, but are not limited to, the following values:  \n- "photo" - A photo. \n- "album" - A photo album. \n- "video" - A video. \n- "article" - An article, specified by a link.',
                    ),
                  ),
                  thumbnails: v.pipe(
                    v.array(
                      v.partial(
                        v.object({
                          description: v.pipe(
                            v.string(),
                            v.description('Potential name of the thumbnail.'),
                          ),
                          image: v.pipe(
                            v.partial(
                              v.object({
                                height: v.pipe(
                                  v.pipe(
                                    v.number(),
                                    v.integer(),
                                    v.minValue(0),
                                    v.maxValue(4294967295),
                                  ),
                                  v.description('The height, in pixels, of the linked resource.'),
                                ),
                                type: v.pipe(v.string(), v.description('Media type of the link.')),
                                url: v.pipe(v.string(), v.description('Image url.')),
                                width: v.pipe(
                                  v.pipe(
                                    v.number(),
                                    v.integer(),
                                    v.minValue(0),
                                    v.maxValue(4294967295),
                                  ),
                                  v.description('The width, in pixels, of the linked resource.'),
                                ),
                              }),
                            ),
                            v.description('Image resource.'),
                          ),
                          url: v.pipe(
                            v.string(),
                            v.description('URL of the webpage containing the image.'),
                          ),
                        }),
                      ),
                    ),
                    v.description(
                      'If the attachment is an album, this property is a list of potential additional thumbnails from the album.',
                    ),
                  ),
                  url: v.pipe(
                    v.string(),
                    v.description('The link to the attachment, which should be of type text/html.'),
                  ),
                }),
              ),
            ),
            v.description('The media objects attached to this activity.'),
          ),
          content: v.pipe(
            v.string(),
            v.description('The HTML-formatted content, which is suitable for display.'),
          ),
          id: v.pipe(
            v.string(),
            v.description(
              'The ID of the object. When resharing an activity, this is the ID of the activity that is being reshared.',
            ),
          ),
          objectType: v.pipe(
            v.string(),
            v.description(
              'The type of the object. Possible values include, but are not limited to, the following values:  \n- "note" - Textual content. \n- "activity" - A Google+ activity.',
            ),
          ),
          originalContent: v.pipe(
            v.string(),
            v.description(
              'The content (text) as provided by the author, which is stored without any HTML formatting. When creating or updating an activity, this value must be supplied as plain text in the request.',
            ),
          ),
          plusoners: v.pipe(
            v.partial(
              v.object({
                selfLink: v.pipe(
                  v.string(),
                  v.description("The URL for the collection of people who +1'd this activity."),
                ),
                totalItems: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
                  v.description("Total number of people who +1'd this activity."),
                ),
              }),
            ),
            v.description("People who +1'd this activity."),
          ),
          replies: v.pipe(
            v.partial(
              v.object({
                selfLink: v.pipe(
                  v.string(),
                  v.description(
                    'The URL for the collection of comments in reply to this activity.',
                  ),
                ),
                totalItems: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
                  v.description('Total number of comments on this activity.'),
                ),
              }),
            ),
            v.description('Comments in reply to this activity.'),
          ),
          resharers: v.pipe(
            v.partial(
              v.object({
                selfLink: v.pipe(
                  v.string(),
                  v.description('The URL for the collection of resharers.'),
                ),
                totalItems: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
                  v.description('Total number of people who reshared this activity.'),
                ),
              }),
            ),
            v.description('People who reshared this activity.'),
          ),
          url: v.pipe(v.string(), v.description('The URL that points to the linked resource.')),
        }),
      ),
      v.description('The object of this activity.'),
    ),
  ),
  placeId: v.optional(
    v.pipe(v.string(), v.description('ID of the place where this activity occurred.')),
  ),
  placeName: v.optional(
    v.pipe(v.string(), v.description('Name of the place where this activity occurred.')),
  ),
  provider: v.optional(
    v.pipe(
      v.partial(
        v.object({ title: v.pipe(v.string(), v.description('Name of the service provider.')) }),
      ),
      v.description('The service provider that initially published this activity.'),
    ),
  ),
  published: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The time at which this activity was initially published. Formatted as an RFC 3339 timestamp.',
      ),
    ),
  ),
  radius: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Radius, in meters, of the region where this activity occurred, centered at the latitude and longitude identified in geocode.',
      ),
    ),
  ),
  title: v.optional(v.pipe(v.string(), v.description('Title of this activity.'))),
  updated: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The time at which this activity was last updated. Formatted as an RFC 3339 timestamp.',
      ),
    ),
  ),
  url: v.optional(v.pipe(v.string(), v.description('The link to this activity.'))),
  verb: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'This activity\'s verb, which indicates the action that was performed. Possible values include, but are not limited to, the following values:  \n- "post" - Publish content to the stream. \n- "share" - Reshare an activity.',
      ),
    ),
  ),
})

export type Activity = v.InferOutput<typeof ActivitySchema>

export const ActivityFeedSchema = v.object({
  etag: v.optional(
    v.pipe(v.string(), v.description('ETag of this response for caching purposes.')),
  ),
  id: v.optional(
    v.pipe(v.string(), v.description('The ID of this collection of activities. Deprecated.')),
  ),
  items: v.optional(
    v.pipe(v.array(ActivitySchema), v.description('The activities in this page of results.')),
  ),
  kind: v.pipe(
    v.optional(v.string(), 'plus#activityFeed'),
    v.description(
      'Identifies this resource as a collection of activities. Value: "plus#activityFeed".',
    ),
  ),
  nextLink: v.optional(v.pipe(v.string(), v.description('Link to the next page of activities.'))),
  nextPageToken: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The continuation token, which is used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
      ),
    ),
  ),
  selfLink: v.optional(v.pipe(v.string(), v.description('Link to this activity resource.'))),
  title: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The title of this collection of activities, which is a truncated portion of the content.',
      ),
    ),
  ),
  updated: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The time at which this collection of activities was last updated. Formatted as an RFC 3339 timestamp.',
      ),
    ),
  ),
})

export type ActivityFeed = v.InferOutput<typeof ActivityFeedSchema>

export const CommentSchema = v.object({
  actor: v.optional(
    v.pipe(
      v.partial(
        v.object({
          clientSpecificActorInfo: v.pipe(
            v.partial(
              v.object({
                youtubeActorInfo: v.pipe(
                  v.partial(
                    v.object({
                      channelId: v.pipe(
                        v.string(),
                        v.description('ID of the YouTube channel owned by the Actor.'),
                      ),
                    }),
                  ),
                  v.description('Actor info specific to YouTube clients.'),
                ),
              }),
            ),
            v.description('Actor info specific to particular clients.'),
          ),
          displayName: v.pipe(
            v.string(),
            v.description('The name of this actor, suitable for display.'),
          ),
          id: v.pipe(v.string(), v.description('The ID of the actor.')),
          image: v.pipe(
            v.partial(
              v.object({
                url: v.pipe(
                  v.string(),
                  v.description(
                    "The URL of the actor's profile photo. To resize the image and crop it to a square, append the query string ?sz=x, where x is the dimension in pixels of each side.",
                  ),
                ),
              }),
            ),
            v.description('The image representation of this actor.'),
          ),
          url: v.pipe(v.string(), v.description('A link to the Person resource for this actor.')),
          verification: v.pipe(
            v.partial(
              v.object({
                adHocVerified: v.pipe(
                  v.string(),
                  v.description('Verification for one-time or manual processes.'),
                ),
              }),
            ),
            v.description('Verification status of actor.'),
          ),
        }),
      ),
      v.description('The person who posted this comment.'),
    ),
  ),
  etag: v.optional(
    v.pipe(v.string(), v.description('ETag of this response for caching purposes.')),
  ),
  id: v.optional(v.pipe(v.string(), v.description('The ID of this comment.'))),
  inReplyTo: v.optional(
    v.pipe(
      v.array(
        v.partial(
          v.object({
            id: v.pipe(v.string(), v.description('The ID of the activity.')),
            url: v.pipe(v.string(), v.description('The URL of the activity.')),
          }),
        ),
      ),
      v.description('The activity this comment replied to.'),
    ),
  ),
  kind: v.pipe(
    v.optional(v.string(), 'plus#comment'),
    v.description('Identifies this resource as a comment. Value: "plus#comment".'),
  ),
  object: v.optional(
    v.pipe(
      v.object({
        content: v.optional(
          v.pipe(v.string(), v.description('The HTML-formatted content, suitable for display.')),
        ),
        objectType: v.pipe(
          v.optional(v.string(), 'comment'),
          v.description(
            'The object type of this comment. Possible values are:  \n- "comment" - A comment in reply to an activity.',
          ),
        ),
        originalContent: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The content (text) as provided by the author, stored without any HTML formatting. When creating or updating a comment, this value must be supplied as plain text in the request.',
            ),
          ),
        ),
      }),
      v.description('The object of this comment.'),
    ),
  ),
  plusoners: v.optional(
    v.pipe(
      v.partial(
        v.object({
          totalItems: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
            v.description("Total number of people who +1'd this comment."),
          ),
        }),
      ),
      v.description("People who +1'd this comment."),
    ),
  ),
  published: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The time at which this comment was initially published. Formatted as an RFC 3339 timestamp.',
      ),
    ),
  ),
  selfLink: v.optional(v.pipe(v.string(), v.description('Link to this comment resource.'))),
  updated: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The time at which this comment was last updated. Formatted as an RFC 3339 timestamp.',
      ),
    ),
  ),
  verb: v.pipe(
    v.optional(v.string(), 'post'),
    v.description(
      'This comment\'s verb, indicating what action was performed. Possible values are:  \n- "post" - Publish content to the stream.',
    ),
  ),
})

export type Comment = v.InferOutput<typeof CommentSchema>

export const CommentFeedSchema = v.object({
  etag: v.optional(
    v.pipe(v.string(), v.description('ETag of this response for caching purposes.')),
  ),
  id: v.optional(v.pipe(v.string(), v.description('The ID of this collection of comments.'))),
  items: v.optional(
    v.pipe(v.array(CommentSchema), v.description('The comments in this page of results.')),
  ),
  kind: v.pipe(
    v.optional(v.string(), 'plus#commentFeed'),
    v.description(
      'Identifies this resource as a collection of comments. Value: "plus#commentFeed".',
    ),
  ),
  nextLink: v.optional(v.pipe(v.string(), v.description('Link to the next page of activities.'))),
  nextPageToken: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The continuation token, which is used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
      ),
    ),
  ),
  title: v.optional(v.pipe(v.string(), v.description('The title of this collection of comments.'))),
  updated: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The time at which this collection of comments was last updated. Formatted as an RFC 3339 timestamp.',
      ),
    ),
  ),
})

export type CommentFeed = v.InferOutput<typeof CommentFeedSchema>

export const PersonSchema = v.object({
  aboutMe: v.optional(v.pipe(v.string(), v.description('A short biography for this person.'))),
  ageRange: v.optional(
    v.pipe(
      v.partial(
        v.object({
          max: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'The age range\'s upper bound, if any. Possible values include, but are not limited to, the following:  \n- "17" - for age 17 \n- "20" - for age 20',
            ),
          ),
          min: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'The age range\'s lower bound, if any. Possible values include, but are not limited to, the following:  \n- "21" - for age 21 \n- "18" - for age 18',
            ),
          ),
        }),
      ),
      v.description(
        "The age range of the person. Valid ranges are 17 or younger, 18 to 20, and 21 or older. Age is determined from the user's birthday using Western age reckoning.",
      ),
    ),
  ),
  birthday: v.optional(
    v.pipe(v.string(), v.description("The person's date of birth, represented as YYYY-MM-DD.")),
  ),
  braggingRights: v.optional(
    v.pipe(v.string(), v.description('The "bragging rights" line of this person.')),
  ),
  circledByCount: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'For followers who are visible, the number of people who have added this person or page to a circle.',
      ),
    ),
  ),
  cover: v.optional(
    v.pipe(
      v.partial(
        v.object({
          coverInfo: v.pipe(
            v.partial(
              v.object({
                leftImageOffset: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  v.description(
                    'The difference between the left position of the cover image and the actual displayed cover image. Only valid for banner layout.',
                  ),
                ),
                topImageOffset: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  v.description(
                    'The difference between the top position of the cover image and the actual displayed cover image. Only valid for banner layout.',
                  ),
                ),
              }),
            ),
            v.description('Extra information about the cover photo.'),
          ),
          coverPhoto: v.pipe(
            v.partial(
              v.object({
                height: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  v.description('The height of the image.'),
                ),
                url: v.pipe(v.string(), v.description('The URL of the image.')),
                width: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  v.description('The width of the image.'),
                ),
              }),
            ),
            v.description("The person's primary cover image."),
          ),
          layout: v.pipe(
            v.string(),
            v.description(
              'The layout of the cover art. Possible values include, but are not limited to, the following values:  \n- "banner" - One large image banner.',
            ),
          ),
        }),
      ),
      v.description('The cover photo content.'),
    ),
  ),
  currentLocation: v.optional(
    v.pipe(v.string(), v.description('(this field is not currently used)')),
  ),
  displayName: v.optional(
    v.pipe(v.string(), v.description('The name of this person, which is suitable for display.')),
  ),
  domain: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "The hosted domain name for the user's Google Apps account. For instance, example.com. The plus.profile.emails.read or email scope is needed to get this domain name.",
      ),
    ),
  ),
  emails: v.optional(
    v.pipe(
      v.array(
        v.partial(
          v.object({
            type: v.pipe(
              v.string(),
              v.description(
                'The type of address. Possible values include, but are not limited to, the following values:  \n- "account" - Google account email address. \n- "home" - Home email address. \n- "work" - Work email address. \n- "other" - Other.',
              ),
            ),
            value: v.pipe(v.string(), v.description('The email address.')),
          }),
        ),
      ),
      v.description(
        'A list of email addresses that this person has, including their Google account email address, and the public verified email addresses on their Google+ profile. The plus.profile.emails.read scope is needed to retrieve these email addresses, or the email scope can be used to retrieve just the Google account email address.',
      ),
    ),
  ),
  etag: v.optional(
    v.pipe(v.string(), v.description('ETag of this response for caching purposes.')),
  ),
  gender: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The person\'s gender. Possible values include, but are not limited to, the following values:  \n- "male" - Male gender. \n- "female" - Female gender. \n- "other" - Other.',
      ),
    ),
  ),
  id: v.optional(v.pipe(v.string(), v.description('The ID of this person.'))),
  image: v.optional(
    v.pipe(
      v.partial(
        v.object({
          isDefault: v.pipe(
            v.boolean(),
            v.description("Whether the person's profile photo is the default one"),
          ),
          url: v.pipe(
            v.string(),
            v.description(
              "The URL of the person's profile photo. To resize the image and crop it to a square, append the query string ?sz=x, where x is the dimension in pixels of each side.",
            ),
          ),
        }),
      ),
      v.description("The representation of the person's profile photo."),
    ),
  ),
  isPlusUser: v.optional(
    v.pipe(v.boolean(), v.description('Whether this user has signed up for Google+.')),
  ),
  kind: v.pipe(
    v.optional(v.string(), 'plus#person'),
    v.description('Identifies this resource as a person. Value: "plus#person".'),
  ),
  language: v.optional(
    v.pipe(v.string(), v.description("The user's preferred language for rendering.")),
  ),
  name: v.optional(
    v.pipe(
      v.partial(
        v.object({
          familyName: v.pipe(
            v.string(),
            v.description('The family name (last name) of this person.'),
          ),
          formatted: v.pipe(
            v.string(),
            v.description('The full name of this person, including middle names, suffixes, etc.'),
          ),
          givenName: v.pipe(
            v.string(),
            v.description('The given name (first name) of this person.'),
          ),
          honorificPrefix: v.pipe(
            v.string(),
            v.description('The honorific prefixes (such as "Dr." or "Mrs.") for this person.'),
          ),
          honorificSuffix: v.pipe(
            v.string(),
            v.description('The honorific suffixes (such as "Jr.") for this person.'),
          ),
          middleName: v.pipe(v.string(), v.description('The middle name of this person.')),
        }),
      ),
      v.description("An object representation of the individual components of a person's name."),
    ),
  ),
  nickname: v.optional(v.pipe(v.string(), v.description('The nickname of this person.'))),
  objectType: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Type of person within Google+. Possible values include, but are not limited to, the following values:  \n- "person" - represents an actual person. \n- "page" - represents a page.',
      ),
    ),
  ),
  occupation: v.optional(v.pipe(v.string(), v.description('The occupation of this person.'))),
  organizations: v.optional(
    v.pipe(
      v.array(
        v.partial(
          v.object({
            department: v.pipe(
              v.string(),
              v.description('The department within the organization. Deprecated.'),
            ),
            description: v.pipe(
              v.string(),
              v.description(
                "A short description of the person's role in this organization. Deprecated.",
              ),
            ),
            endDate: v.pipe(
              v.string(),
              v.description('The date that the person left this organization.'),
            ),
            location: v.pipe(
              v.string(),
              v.description('The location of this organization. Deprecated.'),
            ),
            name: v.pipe(v.string(), v.description('The name of the organization.')),
            primary: v.pipe(
              v.boolean(),
              v.description(
                'If "true", indicates this organization is the person\'s primary one, which is typically interpreted as the current one.',
              ),
            ),
            startDate: v.pipe(
              v.string(),
              v.description('The date that the person joined this organization.'),
            ),
            title: v.pipe(
              v.string(),
              v.description("The person's job title or role within the organization."),
            ),
            type: v.pipe(
              v.string(),
              v.description(
                'The type of organization. Possible values include, but are not limited to, the following values:  \n- "work" - Work. \n- "school" - School.',
              ),
            ),
          }),
        ),
      ),
      v.description(
        'A list of current or past organizations with which this person is associated.',
      ),
    ),
  ),
  placesLived: v.optional(
    v.pipe(
      v.array(
        v.partial(
          v.object({
            primary: v.pipe(
              v.boolean(),
              v.description(
                'If "true", this place of residence is this person\'s primary residence.',
              ),
            ),
            value: v.pipe(
              v.string(),
              v.description(
                'A place where this person has lived. For example: "Seattle, WA", "Near Toronto".',
              ),
            ),
          }),
        ),
      ),
      v.description('A list of places where this person has lived.'),
    ),
  ),
  plusOneCount: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description("If a Google+ Page, the number of people who have +1'd this page."),
    ),
  ),
  relationshipStatus: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The person\'s relationship status. Possible values include, but are not limited to, the following values:  \n- "single" - Person is single. \n- "in_a_relationship" - Person is in a relationship. \n- "engaged" - Person is engaged. \n- "married" - Person is married. \n- "its_complicated" - The relationship is complicated. \n- "open_relationship" - Person is in an open relationship. \n- "widowed" - Person is widowed. \n- "in_domestic_partnership" - Person is in a domestic partnership. \n- "in_civil_union" - Person is in a civil union.',
      ),
    ),
  ),
  skills: v.optional(v.pipe(v.string(), v.description("The person's skills."))),
  tagline: v.optional(
    v.pipe(v.string(), v.description('The brief description (tagline) of this person.')),
  ),
  url: v.optional(v.pipe(v.string(), v.description("The URL of this person's profile."))),
  urls: v.optional(
    v.pipe(
      v.array(
        v.partial(
          v.object({
            label: v.pipe(v.string(), v.description('The label of the URL.')),
            type: v.pipe(
              v.string(),
              v.description(
                'The type of URL. Possible values include, but are not limited to, the following values:  \n- "otherProfile" - URL for another profile. \n- "contributor" - URL to a site for which this person is a contributor. \n- "website" - URL for this Google+ Page\'s primary website. \n- "other" - Other URL.',
              ),
            ),
            value: v.pipe(v.string(), v.description('The URL value.')),
          }),
        ),
      ),
      v.description('A list of URLs for this person.'),
    ),
  ),
  verified: v.optional(
    v.pipe(v.boolean(), v.description('Whether the person or Google+ Page has been verified.')),
  ),
})

export type Person = v.InferOutput<typeof PersonSchema>

export const PeopleFeedSchema = v.object({
  etag: v.optional(
    v.pipe(v.string(), v.description('ETag of this response for caching purposes.')),
  ),
  items: v.optional(
    v.pipe(
      v.array(PersonSchema),
      v.description(
        'The people in this page of results. Each item includes the id, displayName, image, and url for the person. To retrieve additional profile data, see the people.get method.',
      ),
    ),
  ),
  kind: v.pipe(
    v.optional(v.string(), 'plus#peopleFeed'),
    v.description('Identifies this resource as a collection of people. Value: "plus#peopleFeed".'),
  ),
  nextPageToken: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The continuation token, which is used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
      ),
    ),
  ),
  selfLink: v.optional(v.pipe(v.string(), v.description('Link to this resource.'))),
  title: v.optional(v.pipe(v.string(), v.description('The title of this collection of people.'))),
  totalItems: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'The total number of people available in this list. The number of people in a response might be smaller due to paging. This might not be set for all collections.',
      ),
    ),
  ),
})

export type PeopleFeed = v.InferOutput<typeof PeopleFeedSchema>

export const AltParamsSchema = v.literal('json')
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UserIpParamsSchema = v.string()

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
  query: v.object({
    alt: v.optional(v.literal('json')),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    userIp: v.optional(v.string()),
    query: v.string(),
    language: v.optional(v.string()),
    maxResults: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 20 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(20),
      ),
    ),
    orderBy: v.optional(v.picklist(['best', 'recent'])),
    pageToken: v.optional(v.string()),
  }),
  response: ActivityFeedSchema,
})

export const getActivitiesActivityIdHandler = defineHandler({
  param: v.object({ activityId: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      userIp: v.string(),
    }),
  ),
  response: ActivitySchema,
})

export const getActivitiesActivityIdCommentsHandler = defineHandler({
  param: v.object({ activityId: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      userIp: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 500 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(500),
      ),
      pageToken: v.string(),
      sortOrder: v.picklist(['ascending', 'descending']),
    }),
  ),
  response: CommentFeedSchema,
})

export const getActivitiesActivityIdPeopleCollectionHandler = defineHandler({
  param: v.object({ activityId: v.string(), collection: v.picklist(['plusoners', 'resharers']) }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      userIp: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      pageToken: v.string(),
    }),
  ),
  response: PeopleFeedSchema,
})

export const getCommentsCommentIdHandler = defineHandler({
  param: v.object({ commentId: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      userIp: v.string(),
    }),
  ),
  response: CommentSchema,
})

export const getPeopleHandler = defineHandler({
  query: v.object({
    alt: v.optional(v.literal('json')),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    userIp: v.optional(v.string()),
    query: v.string(),
    language: v.optional(v.string()),
    maxResults: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(50),
      ),
    ),
    pageToken: v.optional(v.string()),
  }),
  response: PeopleFeedSchema,
})

export const getPeopleUserIdHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      userIp: v.string(),
    }),
  ),
  response: PersonSchema,
})

export const getPeopleUserIdActivitiesCollectionHandler = defineHandler({
  param: v.object({ userId: v.string(), collection: v.literal('public') }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      userIp: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ActivityFeedSchema,
})

export const getPeopleUserIdPeopleCollectionHandler = defineHandler({
  param: v.object({ userId: v.string(), collection: v.picklist(['connected', 'visible']) }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      userIp: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      orderBy: v.picklist(['alphabetical', 'best']),
      pageToken: v.string(),
    }),
  ),
  response: PeopleFeedSchema,
})
