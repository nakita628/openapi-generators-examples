import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const PlusAclentryResourceSchema = type({
  'displayName?': type('string').describe(
    'A descriptive name for this entry. Suitable for display.',
  ),
  'id?': type('string').describe(
    'The ID of the entry. For entries of type "person" or "circle", this is the ID of the resource. For other types, this property is not set.',
  ),
  'type?': type('string').describe(
    'The type of entry describing to whom access is granted. Possible values are:  \n- "person" - Access to an individual. \n- "circle" - Access to members of a circle. \n- "myCircles" - Access to members of all the person\'s circles. \n- "extendedCircles" - Access to members of all the person\'s circles, plus all of the people in their circles. \n- "domain" - Access to members of the person\'s Google Apps domain. \n- "public" - Access to anyone on the web.',
  ),
})

export type PlusAclentryResource = typeof PlusAclentryResourceSchema.infer

export const AclSchema = type({
  'description?': type('string').describe(
    'Description of the access granted, suitable for display.',
  ),
  'items?': type(PlusAclentryResourceSchema).array().describe('The list of access entries.'),
  'kind?': type('string').describe(
    'Identifies this resource as a collection of access controls. Value: "plus#acl".',
  ),
})

export type Acl = typeof AclSchema.infer

export const PlaceSchema = type({
  'address?': type({
    'formatted?': type('string').describe('The formatted address for display.'),
  }).describe('The physical address of the place.'),
  'displayName?': type('string').describe('The display name of the place.'),
  'id?': type('string').describe('The id of the place.'),
  'kind?': type('string').describe('Identifies this resource as a place. Value: "plus#place".'),
  'position?': type({
    'latitude?': type('number').describe('The latitude of this position.'),
    'longitude?': type('number').describe('The longitude of this position.'),
  }).describe('The position of the place.'),
})

export type Place = typeof PlaceSchema.infer

export const ActivitySchema = type({
  'access?': AclSchema.describe('Identifies who has access to see this activity.'),
  'actor?': type({
    'clientSpecificActorInfo?': type({
      'youtubeActorInfo?': type({
        'channelId?': type('string').describe('ID of the YouTube channel owned by the Actor.'),
      }).describe('Actor info specific to YouTube clients.'),
    }).describe('Actor info specific to particular clients.'),
    'displayName?': type('string').describe('The name of the actor, suitable for display.'),
    'id?': type('string').describe("The ID of the actor's Person resource."),
    'image?': type({
      'url?': type('string').describe(
        "The URL of the actor's profile photo. To resize the image and crop it to a square, append the query string ?sz=x, where x is the dimension in pixels of each side.",
      ),
    }).describe('The image representation of the actor.'),
    'name?': type({
      'familyName?': type('string').describe('The family name ("last name") of the actor.'),
      'givenName?': type('string').describe('The given name ("first name") of the actor.'),
    }).describe('An object representation of the individual components of name.'),
    'url?': type('string').describe("The link to the actor's Google profile."),
    'verification?': type({
      'adHocVerified?': type('string').describe('Verification for one-time or manual processes.'),
    }).describe('Verification status of actor.'),
  }).describe('The person who performed this activity.'),
  'address?': type('string').describe('Street address where this activity occurred.'),
  'annotation?': type('string').describe(
    'Additional content added by the person who shared this activity, applicable only when resharing an activity.',
  ),
  'crosspostSource?': type('string').describe(
    'If this activity is a crosspost from another system, this property specifies the ID of the original activity.',
  ),
  'etag?': type('string').describe('ETag of this response for caching purposes.'),
  'geocode?': type('string').describe(
    'Latitude and longitude where this activity occurred. Format is latitude followed by longitude, space separated.',
  ),
  'id?': type('string').describe('The ID of this activity.'),
  'kind?': type('string').describe(
    'Identifies this resource as an activity. Value: "plus#activity".',
  ),
  'location?': PlaceSchema.describe('The location where this activity occurred.'),
  'object?': type({
    'actor?': type({
      'clientSpecificActorInfo?': type({
        'youtubeActorInfo?': type({
          'channelId?': type('string').describe('ID of the YouTube channel owned by the Actor.'),
        }).describe('Actor info specific to YouTube clients.'),
      }).describe('Actor info specific to particular clients.'),
      'displayName?': type('string').describe(
        "The original actor's name, which is suitable for display.",
      ),
      'id?': type('string').describe('ID of the original actor.'),
      'image?': type({
        'url?': type('string').describe(
          'A URL that points to a thumbnail photo of the original actor.',
        ),
      }).describe('The image representation of the original actor.'),
      'url?': type('string').describe("A link to the original actor's Google profile."),
      'verification?': type({
        'adHocVerified?': type('string').describe('Verification for one-time or manual processes.'),
      }).describe('Verification status of actor.'),
    }).describe(
      "If this activity's object is itself another activity, such as when a person reshares an activity, this property specifies the original activity's actor.",
    ),
    'attachments?': type(
      type({
        'content?': type('string').describe(
          'If the attachment is an article, this property contains a snippet of text from the article. It can also include descriptions for other types.',
        ),
        'displayName?': type('string').describe(
          'The title of the attachment, such as a photo caption or an article title.',
        ),
        'embed?': type({
          'type?': type('string').describe('Media type of the link.'),
          'url?': type('string').describe('URL of the link.'),
        }).describe('If the attachment is a video, the embeddable link.'),
        'fullImage?': type({
          'height?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
            'The height, in pixels, of the linked resource.',
          ),
          'type?': type('string').describe('Media type of the link.'),
          'url?': type('string').describe('URL of the image.'),
          'width?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
            'The width, in pixels, of the linked resource.',
          ),
        }).describe('The full image URL for photo attachments.'),
        'id?': type('string').describe('The ID of the attachment.'),
        'image?': type({
          'height?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
            'The height, in pixels, of the linked resource.',
          ),
          'type?': type('string').describe('Media type of the link.'),
          'url?': type('string').describe('Image URL.'),
          'width?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
            'The width, in pixels, of the linked resource.',
          ),
        }).describe('The preview image for photos or videos.'),
        'objectType?': type('string').describe(
          'The type of media object. Possible values include, but are not limited to, the following values:  \n- "photo" - A photo. \n- "album" - A photo album. \n- "video" - A video. \n- "article" - An article, specified by a link.',
        ),
        'thumbnails?': type(
          type({
            'description?': type('string').describe('Potential name of the thumbnail.'),
            'image?': type({
              'height?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
                'The height, in pixels, of the linked resource.',
              ),
              'type?': type('string').describe('Media type of the link.'),
              'url?': type('string').describe('Image url.'),
              'width?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
                'The width, in pixels, of the linked resource.',
              ),
            }).describe('Image resource.'),
            'url?': type('string').describe('URL of the webpage containing the image.'),
          }),
        )
          .array()
          .describe(
            'If the attachment is an album, this property is a list of potential additional thumbnails from the album.',
          ),
        'url?': type('string').describe(
          'The link to the attachment, which should be of type text/html.',
        ),
      }),
    )
      .array()
      .describe('The media objects attached to this activity.'),
    'content?': type('string').describe(
      'The HTML-formatted content, which is suitable for display.',
    ),
    'id?': type('string').describe(
      'The ID of the object. When resharing an activity, this is the ID of the activity that is being reshared.',
    ),
    'objectType?': type('string').describe(
      'The type of the object. Possible values include, but are not limited to, the following values:  \n- "note" - Textual content. \n- "activity" - A Google+ activity.',
    ),
    'originalContent?': type('string').describe(
      'The content (text) as provided by the author, which is stored without any HTML formatting. When creating or updating an activity, this value must be supplied as plain text in the request.',
    ),
    'plusoners?': type({
      'selfLink?': type('string').describe(
        "The URL for the collection of people who +1'd this activity.",
      ),
      'totalItems?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
        "Total number of people who +1'd this activity.",
      ),
    }).describe("People who +1'd this activity."),
    'replies?': type({
      'selfLink?': type('string').describe(
        'The URL for the collection of comments in reply to this activity.',
      ),
      'totalItems?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
        'Total number of comments on this activity.',
      ),
    }).describe('Comments in reply to this activity.'),
    'resharers?': type({
      'selfLink?': type('string').describe('The URL for the collection of resharers.'),
      'totalItems?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
        'Total number of people who reshared this activity.',
      ),
    }).describe('People who reshared this activity.'),
    'url?': type('string').describe('The URL that points to the linked resource.'),
  }).describe('The object of this activity.'),
  'placeId?': type('string').describe('ID of the place where this activity occurred.'),
  'placeName?': type('string').describe('Name of the place where this activity occurred.'),
  'provider?': type({
    'title?': type('string').describe('Name of the service provider.'),
  }).describe('The service provider that initially published this activity.'),
  'published?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The time at which this activity was initially published. Formatted as an RFC 3339 timestamp.',
  ),
  'radius?': type('string').describe(
    'Radius, in meters, of the region where this activity occurred, centered at the latitude and longitude identified in geocode.',
  ),
  'title?': type('string').describe('Title of this activity.'),
  'updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The time at which this activity was last updated. Formatted as an RFC 3339 timestamp.',
  ),
  'url?': type('string').describe('The link to this activity.'),
  'verb?': type('string').describe(
    'This activity\'s verb, which indicates the action that was performed. Possible values include, but are not limited to, the following values:  \n- "post" - Publish content to the stream. \n- "share" - Reshare an activity.',
  ),
})

export type Activity = typeof ActivitySchema.infer

export const ActivityFeedSchema = type({
  'etag?': type('string').describe('ETag of this response for caching purposes.'),
  'id?': type('string').describe('The ID of this collection of activities. Deprecated.'),
  'items?': type(ActivitySchema).array().describe('The activities in this page of results.'),
  'kind?': type('string').describe(
    'Identifies this resource as a collection of activities. Value: "plus#activityFeed".',
  ),
  'nextLink?': type('string').describe('Link to the next page of activities.'),
  'nextPageToken?': type('string').describe(
    'The continuation token, which is used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
  ),
  'selfLink?': type('string').describe('Link to this activity resource.'),
  'title?': type('string').describe(
    'The title of this collection of activities, which is a truncated portion of the content.',
  ),
  'updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The time at which this collection of activities was last updated. Formatted as an RFC 3339 timestamp.',
  ),
})

export type ActivityFeed = typeof ActivityFeedSchema.infer

export const CommentSchema = type({
  'actor?': type({
    'clientSpecificActorInfo?': type({
      'youtubeActorInfo?': type({
        'channelId?': type('string').describe('ID of the YouTube channel owned by the Actor.'),
      }).describe('Actor info specific to YouTube clients.'),
    }).describe('Actor info specific to particular clients.'),
    'displayName?': type('string').describe('The name of this actor, suitable for display.'),
    'id?': type('string').describe('The ID of the actor.'),
    'image?': type({
      'url?': type('string').describe(
        "The URL of the actor's profile photo. To resize the image and crop it to a square, append the query string ?sz=x, where x is the dimension in pixels of each side.",
      ),
    }).describe('The image representation of this actor.'),
    'url?': type('string').describe('A link to the Person resource for this actor.'),
    'verification?': type({
      'adHocVerified?': type('string').describe('Verification for one-time or manual processes.'),
    }).describe('Verification status of actor.'),
  }).describe('The person who posted this comment.'),
  'etag?': type('string').describe('ETag of this response for caching purposes.'),
  'id?': type('string').describe('The ID of this comment.'),
  'inReplyTo?': type(
    type({
      'id?': type('string').describe('The ID of the activity.'),
      'url?': type('string').describe('The URL of the activity.'),
    }),
  )
    .array()
    .describe('The activity this comment replied to.'),
  'kind?': type('string').describe('Identifies this resource as a comment. Value: "plus#comment".'),
  'object?': type({
    'content?': type('string').describe('The HTML-formatted content, suitable for display.'),
    'objectType?': type('string').describe(
      'The object type of this comment. Possible values are:  \n- "comment" - A comment in reply to an activity.',
    ),
    'originalContent?': type('string').describe(
      'The content (text) as provided by the author, stored without any HTML formatting. When creating or updating a comment, this value must be supplied as plain text in the request.',
    ),
  }).describe('The object of this comment.'),
  'plusoners?': type({
    'totalItems?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
      "Total number of people who +1'd this comment.",
    ),
  }).describe("People who +1'd this comment."),
  'published?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The time at which this comment was initially published. Formatted as an RFC 3339 timestamp.',
  ),
  'selfLink?': type('string').describe('Link to this comment resource.'),
  'updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The time at which this comment was last updated. Formatted as an RFC 3339 timestamp.',
  ),
  'verb?': type('string').describe(
    'This comment\'s verb, indicating what action was performed. Possible values are:  \n- "post" - Publish content to the stream.',
  ),
})

export type Comment = typeof CommentSchema.infer

export const CommentFeedSchema = type({
  'etag?': type('string').describe('ETag of this response for caching purposes.'),
  'id?': type('string').describe('The ID of this collection of comments.'),
  'items?': type(CommentSchema).array().describe('The comments in this page of results.'),
  'kind?': type('string').describe(
    'Identifies this resource as a collection of comments. Value: "plus#commentFeed".',
  ),
  'nextLink?': type('string').describe('Link to the next page of activities.'),
  'nextPageToken?': type('string').describe(
    'The continuation token, which is used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
  ),
  'title?': type('string').describe('The title of this collection of comments.'),
  'updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The time at which this collection of comments was last updated. Formatted as an RFC 3339 timestamp.',
  ),
})

export type CommentFeed = typeof CommentFeedSchema.infer

export const PersonSchema = type({
  'aboutMe?': type('string').describe('A short biography for this person.'),
  'ageRange?': type({
    'max?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'The age range\'s upper bound, if any. Possible values include, but are not limited to, the following:  \n- "17" - for age 17 \n- "20" - for age 20',
    ),
    'min?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'The age range\'s lower bound, if any. Possible values include, but are not limited to, the following:  \n- "21" - for age 21 \n- "18" - for age 18',
    ),
  }).describe(
    "The age range of the person. Valid ranges are 17 or younger, 18 to 20, and 21 or older. Age is determined from the user's birthday using Western age reckoning.",
  ),
  'birthday?': type('string').describe("The person's date of birth, represented as YYYY-MM-DD."),
  'braggingRights?': type('string').describe('The "bragging rights" line of this person.'),
  'circledByCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'For followers who are visible, the number of people who have added this person or page to a circle.',
  ),
  'cover?': type({
    'coverInfo?': type({
      'leftImageOffset?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe(
        'The difference between the left position of the cover image and the actual displayed cover image. Only valid for banner layout.',
      ),
      'topImageOffset?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe(
        'The difference between the top position of the cover image and the actual displayed cover image. Only valid for banner layout.',
      ),
    }).describe('Extra information about the cover photo.'),
    'coverPhoto?': type({
      'height?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'The height of the image.',
      ),
      'url?': type('string').describe('The URL of the image.'),
      'width?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'The width of the image.',
      ),
    }).describe("The person's primary cover image."),
    'layout?': type('string').describe(
      'The layout of the cover art. Possible values include, but are not limited to, the following values:  \n- "banner" - One large image banner.',
    ),
  }).describe('The cover photo content.'),
  'currentLocation?': type('string').describe('(this field is not currently used)'),
  'displayName?': type('string').describe(
    'The name of this person, which is suitable for display.',
  ),
  'domain?': type('string').describe(
    "The hosted domain name for the user's Google Apps account. For instance, example.com. The plus.profile.emails.read or email scope is needed to get this domain name.",
  ),
  'emails?': type(
    type({
      'type?': type('string').describe(
        'The type of address. Possible values include, but are not limited to, the following values:  \n- "account" - Google account email address. \n- "home" - Home email address. \n- "work" - Work email address. \n- "other" - Other.',
      ),
      'value?': type('string').describe('The email address.'),
    }),
  )
    .array()
    .describe(
      'A list of email addresses that this person has, including their Google account email address, and the public verified email addresses on their Google+ profile. The plus.profile.emails.read scope is needed to retrieve these email addresses, or the email scope can be used to retrieve just the Google account email address.',
    ),
  'etag?': type('string').describe('ETag of this response for caching purposes.'),
  'gender?': type('string').describe(
    'The person\'s gender. Possible values include, but are not limited to, the following values:  \n- "male" - Male gender. \n- "female" - Female gender. \n- "other" - Other.',
  ),
  'id?': type('string').describe('The ID of this person.'),
  'image?': type({
    'isDefault?': type('boolean').describe("Whether the person's profile photo is the default one"),
    'url?': type('string').describe(
      "The URL of the person's profile photo. To resize the image and crop it to a square, append the query string ?sz=x, where x is the dimension in pixels of each side.",
    ),
  }).describe("The representation of the person's profile photo."),
  'isPlusUser?': type('boolean').describe('Whether this user has signed up for Google+.'),
  'kind?': type('string').describe('Identifies this resource as a person. Value: "plus#person".'),
  'language?': type('string').describe("The user's preferred language for rendering."),
  'name?': type({
    'familyName?': type('string').describe('The family name (last name) of this person.'),
    'formatted?': type('string').describe(
      'The full name of this person, including middle names, suffixes, etc.',
    ),
    'givenName?': type('string').describe('The given name (first name) of this person.'),
    'honorificPrefix?': type('string').describe(
      'The honorific prefixes (such as "Dr." or "Mrs.") for this person.',
    ),
    'honorificSuffix?': type('string').describe(
      'The honorific suffixes (such as "Jr.") for this person.',
    ),
    'middleName?': type('string').describe('The middle name of this person.'),
  }).describe("An object representation of the individual components of a person's name."),
  'nickname?': type('string').describe('The nickname of this person.'),
  'objectType?': type('string').describe(
    'Type of person within Google+. Possible values include, but are not limited to, the following values:  \n- "person" - represents an actual person. \n- "page" - represents a page.',
  ),
  'occupation?': type('string').describe('The occupation of this person.'),
  'organizations?': type(
    type({
      'department?': type('string').describe('The department within the organization. Deprecated.'),
      'description?': type('string').describe(
        "A short description of the person's role in this organization. Deprecated.",
      ),
      'endDate?': type('string').describe('The date that the person left this organization.'),
      'location?': type('string').describe('The location of this organization. Deprecated.'),
      'name?': type('string').describe('The name of the organization.'),
      'primary?': type('boolean').describe(
        'If "true", indicates this organization is the person\'s primary one, which is typically interpreted as the current one.',
      ),
      'startDate?': type('string').describe('The date that the person joined this organization.'),
      'title?': type('string').describe("The person's job title or role within the organization."),
      'type?': type('string').describe(
        'The type of organization. Possible values include, but are not limited to, the following values:  \n- "work" - Work. \n- "school" - School.',
      ),
    }),
  )
    .array()
    .describe('A list of current or past organizations with which this person is associated.'),
  'placesLived?': type(
    type({
      'primary?': type('boolean').describe(
        'If "true", this place of residence is this person\'s primary residence.',
      ),
      'value?': type('string').describe(
        'A place where this person has lived. For example: "Seattle, WA", "Near Toronto".',
      ),
    }),
  )
    .array()
    .describe('A list of places where this person has lived.'),
  'plusOneCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "If a Google+ Page, the number of people who have +1'd this page.",
  ),
  'relationshipStatus?': type('string').describe(
    'The person\'s relationship status. Possible values include, but are not limited to, the following values:  \n- "single" - Person is single. \n- "in_a_relationship" - Person is in a relationship. \n- "engaged" - Person is engaged. \n- "married" - Person is married. \n- "its_complicated" - The relationship is complicated. \n- "open_relationship" - Person is in an open relationship. \n- "widowed" - Person is widowed. \n- "in_domestic_partnership" - Person is in a domestic partnership. \n- "in_civil_union" - Person is in a civil union.',
  ),
  'skills?': type('string').describe("The person's skills."),
  'tagline?': type('string').describe('The brief description (tagline) of this person.'),
  'url?': type('string').describe("The URL of this person's profile."),
  'urls?': type(
    type({
      'label?': type('string').describe('The label of the URL.'),
      'type?': type('string').describe(
        'The type of URL. Possible values include, but are not limited to, the following values:  \n- "otherProfile" - URL for another profile. \n- "contributor" - URL to a site for which this person is a contributor. \n- "website" - URL for this Google+ Page\'s primary website. \n- "other" - Other URL.',
      ),
      'value?': type('string').describe('The URL value.'),
    }),
  )
    .array()
    .describe('A list of URLs for this person.'),
  'verified?': type('boolean').describe('Whether the person or Google+ Page has been verified.'),
})

export type Person = typeof PersonSchema.infer

export const PeopleFeedSchema = type({
  'etag?': type('string').describe('ETag of this response for caching purposes.'),
  'items?': type(PersonSchema)
    .array()
    .describe(
      'The people in this page of results. Each item includes the id, displayName, image, and url for the person. To retrieve additional profile data, see the people.get method.',
    ),
  'kind?': type('string').describe(
    'Identifies this resource as a collection of people. Value: "plus#peopleFeed".',
  ),
  'nextPageToken?': type('string').describe(
    'The continuation token, which is used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
  ),
  'selfLink?': type('string').describe('Link to this resource.'),
  'title?': type('string').describe('The title of this collection of people.'),
  'totalItems?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of people available in this list. The number of people in a response might be smaller due to paging. This might not be set for all collections.',
  ),
})

export type PeopleFeed = typeof PeopleFeedSchema.infer

export const AltParamsSchema = type("'json'")
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UserIpParamsSchema = type('string')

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
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      query: 'string',
      'language?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 20'),
      'orderBy?': "'best' | 'recent'",
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ActivityFeedSchema['~standard'] },
})

export const getActivitiesActivityIdHandler = defineHandler({
  param: { '~standard': type({ activityId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
  response: { '~standard': ActivitySchema['~standard'] },
})

export const getActivitiesActivityIdCommentsHandler = defineHandler({
  param: { '~standard': type({ activityId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 500'),
      'pageToken?': 'string',
      'sortOrder?': "'ascending' | 'descending'",
    })['~standard'],
  },
  response: { '~standard': CommentFeedSchema['~standard'] },
})

export const getActivitiesActivityIdPeopleCollectionHandler = defineHandler({
  param: {
    '~standard': type({ activityId: 'string', collection: "'plusoners' | 'resharers'" })[
      '~standard'
    ],
  },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': PeopleFeedSchema['~standard'] },
})

export const getCommentsCommentIdHandler = defineHandler({
  param: { '~standard': type({ commentId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
  response: { '~standard': CommentSchema['~standard'] },
})

export const getPeopleHandler = defineHandler({
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      query: 'string',
      'language?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': PeopleFeedSchema['~standard'] },
})

export const getPeopleUserIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
  response: { '~standard': PersonSchema['~standard'] },
})

export const getPeopleUserIdActivitiesCollectionHandler = defineHandler({
  param: { '~standard': type({ userId: 'string', collection: "'public'" })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ActivityFeedSchema['~standard'] },
})

export const getPeopleUserIdPeopleCollectionHandler = defineHandler({
  param: {
    '~standard': type({ userId: 'string', collection: "'connected' | 'visible'" })['~standard'],
  },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'orderBy?': "'alphabetical' | 'best'",
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': PeopleFeedSchema['~standard'] },
})
