import { t, type UnwrapSchema } from 'elysia'
import {
  FeedbackSchema,
  GroupSchema,
  PostSchema,
  PostSearchResultSchema,
  UserSchema,
} from '../../components/schemas'

export const PostsModel = {
  get_postsQuery: t.Object({
    sort_by: t.Optional(t.String({ default: 'date' })),
    types: t.String(),
    sources: t.String(),
    group_ids: t.Optional(
      t.String({ default: 'The group IDs of every group the current user is a member of.' }),
    ),
    per_page: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 20 })),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    device_pixel_ratio: t.Optional(t.Number({ default: 1 })),
    latitude: t.Optional(t.Number()),
    longitude: t.Optional(t.Number()),
    radius: t.Optional(t.Number({ minimum: 0, maximum: 257500 })),
    date_min: t.Optional(t.Date()),
    date_max: t.Optional(t.Date()),
    outcomes: t.Optional(t.String({ default: '' })),
    user_state: t.Optional(t.String({ default: '' })),
    include_reposts: t.Optional(t.Integer({ minimum: 0, maximum: 1, default: 1 })),
  }),
  get_postsResponse200: t.Object({
    end_index: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The index of the last post being returned (an integer between start_index and num_posts).',
      }),
    ),
    group_ids: t.Optional(
      t.Array(t.String(), {
        description:
          "The IDs of the groups that the posts were retrieved from (will be null when no group IDs were used). These IDs may be a subset of the requested group IDs when a request includes group IDs for groups that are not open archives and that the current user is not a member of.  If the open_archive_groups source is used, these IDs may include the IDs of open archive groups that weren't present in the group_ids parameter of the request.\n",
      }),
    ),
    last_listings_view: t.Optional(
      t.Date({
        description:
          'The UTC date and time when the current user last viewed the newest posts on the All Posts page (may be null). <br /><br /> NOTE: For this to be accurate, clients must update the last_listings_view property of the current user every time the user is shown the newest posts on the All Posts page. <br /><br /> NOTE: For requests using an api key instead of oauth, this field is always null.\n',
      }),
    ),
    num_pages: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The total number of pages available.' }),
    ),
    num_posts: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The total number of posts available.' }),
    ),
    page: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The page number of the posts being returned.',
      }),
    ),
    per_page: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The number of posts being returned per page.',
      }),
    ),
    posts: t.Optional(t.Array(PostSchema)),
    start_index: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The index of the first post being returned (an integer between 1 and num_posts).',
      }),
    ),
  }),
  submit_postBody: t.Form({
    content: t.Optional(t.String({ description: 'A longer description of the item(s).' })),
    expires_in: t.Optional(
      t.String({
        description:
          "When the post should expire.  Defaults to 90 days. Any amount of time from 1 hour to 90 days can be provided.  To pass a number of hours, provide the number of hours prefixed by 'h' (eg. 1hr 24hr). To pass a number of days, provide the number of days prefixed by 'd' (eg. 1d 90d). <br /><br /> Note that posts may not appear instantly after submission because the volunteer moderators of many groups may have additional automatic or manual review processes in place that can cause delays.  So with short expirations (eg. < 8 hours), there is a chance that the post may expire before it's approved and so it will never be published.\n",
      }),
    ),
    fair_offer: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'If set to 1, the post will be posted with the Fair Offer Policy (only valid for offer posts - see https://trashnothing.com/fair_offer_policy ).',
        default: 0,
      }),
    ),
    group_ids: t.Optional(
      t.String({
        description: 'A comma separated list of group IDs to submit the post to (if any).',
      }),
    ),
    latitude: t.Optional(
      t.Numeric({
        description:
          "The latitude corresponding to the location description provided. <br /><br /> If latitude and longitude are not provided, an attempt will be made to automatically geocode the location.  If the location is unable to be geocoded, the post will be rejected* and will have to be resubmitted with a latitude and longitude corresponding to the location or resubmitted with a different location that can be automatically geocoded. <br /><br /> NOTE: The latitude and longitude should NOT be the users' exact location because we don't want to publicize their exact location unless their location description is their full address (which is not recommended). <br /><br /> *When a post is rejected because it can't be geocoded, the returned error will have its identifier property set to 'unknown-location'.\n",
      }),
    ),
    location: t.String({
      minLength: 2,
      maxLength: 30,
      description: 'A short location description.',
    }),
    longitude: t.Optional(
      t.Numeric({
        description:
          'The longitude corresponding to the location description provided. (see the NOTE in latitude description)',
      }),
    ),
    photo_ids: t.Optional(
      t.String({
        description:
          'A comma separated list of the IDs of the photos that should be attached to this post.',
      }),
    ),
    preferences: t.Optional(
      t.String({
        description:
          'A JSON string representing a permanent object that the client persists and modifies based on warnings returned by the post submission process and user input.  Some warnings returned after submitting  a post have a preference_key string property so that users can opt out of those warnings in the future.  To save this opt-out preference, set the property indicated by the preference_key in the preferences object (eg. preferences[preference_key] = 1).  The preferences object is never modified by the server - it is up to the client to initialize, modify and persist the preferences object.\n',
      }),
    ),
    repost: t.Optional(
      t.String({
        description:
          'If the post is a repost of an existing post, this should be set to the post_id of the post that is being reposted.\n',
      }),
    ),
    reselling: t.Optional(
      t.String({
        description:
          'For wanted posts only. If set to 1, the wanted post will show that the poster intends to resell any items that they receive in response to this post.  Posters must declare if they intend to resell items.\n',
      }),
    ),
    session: t.String({
      description:
        "A JSON string representing a temporary object that is used to store data about the submission process for a single post.  The first time a post is submitted, session should be a new empty object (eg. '{}').  The session object should be persisted by the client until that post is successfully submitted and then it  can be discarded so that the next post will start over with a new empty session object.  Every time a post is submitted and the response indicates that the submission was not successful, the session object returned in the response should override the clients copy of the session.\n",
    }),
    title: t.String({
      minLength: 2,
      maxLength: 35,
      description: 'A short description of the item(s).',
    }),
    type: t.String({ description: 'The type of post.  One of: offer, wanted\n' }),
  }),
  submit_postResponse200: t.Object({
    identifier: t.Optional(
      t.String({
        description:
          'When an error or warning is returned, this will contain a short string representing the type of error or warning that occurred.  Is null on success.\n',
      }),
    ),
    message: t.Optional(
      t.String({
        description:
          'Contains text describing the reason a post  was not successful.  Is null on success.\n',
      }),
    ),
    preference_key: t.Optional(
      t.String({
        description:
          "Certain types of warnings can be opted out of.  These warnings will set preference_key to a string that can be  set in the preferences object by the client to opt out of that type of warning in the future (see the description of the preferences parameter for more details).  Is null for errors, success and warnings that can't be opted out of.\n",
      }),
    ),
    result: t.Optional(
      t.String({
        description:
          "One of: success, error, warning. <br /><br /> A success result indicates that the post  was submitted successfully. Note that posts may not appear instantly after submission because the volunteer moderators of many groups may have additional automatic or manual review processes in place that can cause delays. <br /><br /> An error result indicates that there is an error with the post that should be shown to the user and the message property will contain text describing the error. <br /><br /> A warning result indicates that there is a warning about the post  to show the user and the message property will contain a string describing the warning.   A warning result doesn't prevent a post  from being submitted, to continue the submission process after a warning result, just re-submit (with the updated session object) to temporarily override that specific warning.\n",
      }),
    ),
    session: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          "The updated session object that should override the client's copy of the session that was passed in the session parameter. Is null on success.\n",
      }),
    ),
  }),
  get_all_postsQuery: t.Object({
    types: t.String(),
    date_min: t.Date(),
    date_max: t.Date(),
    per_page: t.Optional(t.Integer({ minimum: 1, maximum: 50, default: 20 })),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    device_pixel_ratio: t.Optional(t.Number({ default: 1 })),
  }),
  get_all_postsResponse200: t.Object({ posts: t.Optional(t.Array(PostSchema)) }),
  get_all_posts_changesQuery: t.Object({
    date_min: t.Date(),
    date_max: t.Date(),
    per_page: t.Optional(t.Integer({ minimum: 1, maximum: 50, default: 20 })),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
  }),
  get_all_posts_changesResponse200: t.Object({
    changes: t.Optional(
      t.Array(
        t.Object({
          date: t.Optional(
            t.Date({ description: 'The UTC date and time when the post was changed.' }),
          ),
          post_id: t.Optional(t.String()),
          type: t.Optional(
            t.String({
              description:
                'The type of change.  One of: deleted, undeleted, satisfied, promised, unpromised, withdrawn, edited, expired\n',
            }),
          ),
        }),
      ),
    ),
  }),
  get_posts_by_idsQuery: t.Object({ post_ids: t.String() }),
  get_posts_by_idsResponse200: t.Object({
    forbidden: t.Optional(
      t.Array(t.String(), {
        description: 'The IDs of posts that are forbidden for the current user.',
      }),
    ),
    not_found: t.Optional(
      t.Array(t.String(), {
        description:
          "The IDs of posts that weren't found (may have been deleted or never existed).",
      }),
    ),
    posts: t.Optional(t.Array(PostSchema)),
  }),
  search_postsQuery: t.Object({
    search: t.String(),
    sort_by: t.Optional(t.String({ default: 'relevance' })),
    types: t.String(),
    sources: t.String(),
    group_ids: t.Optional(
      t.String({ default: 'The group IDs of every group the current user is a member of.' }),
    ),
    per_page: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 20 })),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    device_pixel_ratio: t.Optional(t.Number({ default: 1 })),
    latitude: t.Optional(t.Number()),
    longitude: t.Optional(t.Number()),
    radius: t.Optional(t.Number({ minimum: 0, maximum: 257500 })),
    date_min: t.Optional(t.Date()),
    date_max: t.Optional(t.Date()),
    outcomes: t.Optional(t.String({ default: '' })),
    user_state: t.Optional(t.String({ default: '' })),
    include_reposts: t.Optional(t.Integer({ minimum: 0, maximum: 1, default: 1 })),
  }),
  search_postsResponse200: t.Object({
    end_index: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The index of the last post being returned (an integer between start_index and num_posts).',
      }),
    ),
    group_ids: t.Optional(
      t.Array(t.String(), {
        description:
          "The IDs of the groups that the posts were retrieved from (will be null when no group IDs were used). These IDs may be a subset of the requested group IDs when a request includes group IDs for groups that are not open archives and that the current user is not a member of.  If the open_archive_groups source is used, these IDs may include the IDs of open archive groups that weren't present in the group_ids parameter of the request.\n",
      }),
    ),
    num_pages: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The total number of pages available.' }),
    ),
    num_posts: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The total number of posts available.' }),
    ),
    page: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The page number of the posts being returned.',
      }),
    ),
    per_page: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The number of posts being returned per page.',
      }),
    ),
    posts: t.Optional(t.Array(PostSearchResultSchema)),
    start_index: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The index of the first post being returned (an integer between 1 and num_posts).',
      }),
    ),
  }),
  get_postParams: t.Object({ post_id: t.String() }),
  update_postParams: t.Object({ post_id: t.String() }),
  update_postBody: t.Form({
    content: t.Optional(t.String({ description: 'A longer description of the item(s).' })),
    expires_in: t.Optional(
      t.String({
        description:
          "When the post should expire.   Any amount of time from 1 hour to 90 days can be provided.  To pass a number of hours, provide the number of hours prefixed by 'h' (eg. 1hr 24hr). To pass a number of days, provide the number of days prefixed by 'd' (eg. 1d 90d). <br /><br /> Note that updates may not appear instantly after submission because the volunteer moderators of many groups may have additional automatic or manual review processes in place that can cause delays.  So with short expirations (eg. < 8 hours), there is a chance that the post may expire before the update is approved and so it will never be published.\n<br><br> NOTE: The max expiration for a post is 90 days after the post is published.  So updates to posts that try to set an longer expiration will be silently changed to just apply the max expiration.\n",
      }),
    ),
    fair_offer: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'If set to 1, the post will be posted with the Fair Offer Policy (only valid for offer posts - see https://trashnothing.com/fair_offer_policy ).',
        default: 0,
      }),
    ),
    latitude: t.Optional(
      t.Numeric({
        description:
          "The latitude corresponding to the location description provided. <br /><br /> If latitude and longitude are not provided, an attempt will be made to automatically geocode the location.  If the location is unable to be geocoded, the post will be rejected* and will have to be resubmitted with a latitude and longitude corresponding to the location or resubmitted with a different location that can be automatically geocoded. <br /><br /> NOTE: The latitude and longitude should NOT be the users' exact location because we don't want to publicize their exact location unless their location description is their full address (which is not recommended). <br /><br /> *When a post is rejected because it can't be geocoded, the returned error will have its identifier property set to 'unknown-location'.\n",
      }),
    ),
    location: t.String({
      minLength: 2,
      maxLength: 30,
      description: 'A short location description.',
    }),
    longitude: t.Optional(
      t.Numeric({
        description:
          'The longitude corresponding to the location description provided. (see the NOTE in latitude description)',
      }),
    ),
    photo_ids: t.Optional(
      t.String({
        description:
          'A comma separated list of the IDs of the photos that should be attached to this post.',
      }),
    ),
    preferences: t.Optional(
      t.String({
        description:
          'A JSON string representing a permanent object that the client persists and modifies based on warnings returned by the update submission process and user input.  Some warnings returned after submitting  an update have a preference_key string property so that users can opt out of those warnings in the future.  To save this opt-out preference, set the property indicated by the preference_key in the preferences object (eg. preferences[preference_key] = 1).  The preferences object is never modified by the server - it is up to the client to initialize, modify and persist the preferences object.\n',
      }),
    ),
    reselling: t.Optional(
      t.String({
        description:
          'For wanted posts only. If set to 1, the wanted post will show that the poster intends to resell any items that they receive in response to this post.  Posters must declare if they intend to resell items.\n',
      }),
    ),
    session: t.String({
      description:
        "A JSON string representing a temporary object that is used to store data about the update process for a single post.  The first time a post update is submitted, session should be a new empty object (eg. '{}').  The session object should be persisted by the client until that update is successfully submitted and then it  can be discarded so that the next update will start over with a new empty session object.  Every time an update is submitted and the response indicates that the submission was not successful, the session object returned in the response should override the clients copy of the session.\n",
    }),
    title: t.String({
      minLength: 2,
      maxLength: 35,
      description: 'A short description of the item(s).',
    }),
    type: t.String({ description: 'The type of post.  One of: offer, wanted\n' }),
  }),
  update_postResponse200: t.Object({
    identifier: t.Optional(
      t.String({
        description:
          'When an error or warning is returned, this will contain a short string representing the type of error or warning that occurred.  Is null on success.\n',
      }),
    ),
    message: t.Optional(
      t.String({
        description:
          'Contains text describing the reason a post update was not successful.  Is null on success.\n',
      }),
    ),
    preference_key: t.Optional(
      t.String({
        description:
          "Certain types of warnings can be opted out of.  These warnings will set preference_key to a string that can be  set in the preferences object by the client to opt out of that type of warning in the future (see the description of the preferences parameter for more details).  Is null for errors, success and warnings that can't be opted out of.\n",
      }),
    ),
    result: t.Optional(
      t.String({
        description:
          "One of: success, error, warning. <br /><br /> A success result indicates that the post update was submitted successfully. Note that post updates may not appear instantly after submission because the volunteer moderators of many groups may have additional automatic or manual review processes in place that can cause delays. <br /><br /> An error result indicates that there is an error with the post that should be shown to the user and the message property will contain text describing the error. <br /><br /> A warning result indicates that there is a warning about the post update to show the user and the message property will contain a string describing the warning.   A warning result doesn't prevent a post update from being submitted, to continue the submission process after a warning result, just re-submit (with the updated session object) to temporarily override that specific warning.\n",
      }),
    ),
    session: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          "The updated session object that should override the client's copy of the session that was passed in the session parameter. Is null on success.\n",
      }),
    ),
  }),
  delete_postParams: t.Object({ post_id: t.String() }),
  bookmark_postParams: t.Object({ post_id: t.String() }),
  delete_bookmarkParams: t.Object({ post_id: t.String() }),
  get_post_and_related_dataParams: t.Object({ post_id: t.String() }),
  get_post_and_related_dataResponse200: t.Object({
    author: t.Optional(UserSchema),
    author_offer_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Count of offer posts made by the post author in the last 90 days.',
      }),
    ),
    author_posts: t.Optional(
      t.Array(PostSchema, {
        description:
          'Other active posts from the post author in the last 90 days. A maximum of 30 posts will be returned.\n',
      }),
    ),
    author_wanted_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Count of wanted posts made by the post author in the last 90 days.',
      }),
    ),
    bookmarked: t.Optional(
      t.Boolean({
        description:
          "Whether or not the current user has bookmarked this post.  Will be null for api key requests and for the current users' posts.",
      }),
    ),
    feedback: t.Optional(
      t.Array(FeedbackSchema, {
        description: 'Feedback the current user has left on the post author.',
      }),
    ),
    groups: t.Optional(
      t.Array(GroupSchema, { description: 'The groups the post is published on.' }),
    ),
    post: t.Optional(PostSchema),
    replied: t.Optional(
      t.Boolean({
        description:
          "Whether or not the current user has replied to this post.  Will be null for api key requests and for the current users' posts.",
      }),
    ),
    user_can_reply: t.Optional(
      t.Boolean({
        description:
          'Whether or not the current user (if any) can reply to this post. Unverified users cannot reply to posts until they verify their account.\n',
      }),
    ),
    viewed: t.Optional(
      t.Boolean({
        description:
          "Whether or not the current user has previously viewed this post.  Will be null for api key requests and for the current users' posts.",
      }),
    ),
  }),
  promise_postParams: t.Object({ post_id: t.String() }),
  reply_to_postParams: t.Object({ post_id: t.String() }),
  reply_to_postBody: t.Form({
    message: t.String({ description: 'The message to send to the post author.' }),
    photo_ids: t.Optional(
      t.String({
        description:
          'A comma separated list of the IDs of the photos that should be attached to this reply.',
      }),
    ),
  }),
  report_postParams: t.Object({ post_id: t.String() }),
  report_postBody: t.Form({
    details: t.Optional(
      t.String({
        description:
          "An explanation from the current user for why they are reporting this post.   This is useful for users to provide evidence or explain why there is a problem with the post. <br /><br /> NOTE: If reason is set to 'other', details are required.\n",
      }),
    ),
    reason: t.String({
      description:
        "The reason that this post is being reported.  Must be one of: 'spam', 'not free (for sale/trade/borrow)', 'illegal item', 'not family-friendly', 'other', 'mislabeled: is a Want', 'mislabeled: is an Offer'. <br /><br /> NOTE: If reason is set to 'other', the details parameter is required to be set.\n",
    }),
  }),
  satisfy_postParams: t.Object({ post_id: t.String() }),
  share_postParams: t.Object({ post_id: t.String() }),
  unpromise_postParams: t.Object({ post_id: t.String() }),
  withdraw_postParams: t.Object({ post_id: t.String() }),
} as const

export type PostsModel = { [k in keyof typeof PostsModel]: UnwrapSchema<(typeof PostsModel)[k]> }
