import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  FeedbackSchema,
  GroupSchema,
  PostSchema,
  PostSearchResultSchema,
  UserSchema,
} from '../components'

const t = initTRPC.create()

export const postsRouter = t.router({
  getPosts: t.procedure
    .input(
      type({
        'sort_by?': 'string',
        types: 'string',
        sources: 'string',
        'group_ids?': 'string',
        'per_page?': 'number.integer >= 1 & number.integer <= 100',
        'page?': 'number.integer >= 1',
        'device_pixel_ratio?': 'number',
        'latitude?': 'number',
        'longitude?': 'number',
        'radius?': 'number >= 0 & number <= 257500',
        'date_min?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'date_max?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'outcomes?': 'string',
        'user_state?': 'string',
        'include_reposts?': 'number.integer >= 0 & number.integer <= 1',
      }),
    )
    .output(
      type({
        'end_index?': type('number.integer').describe(
          'The index of the last post being returned (an integer between start_index and num_posts).',
        ),
        'group_ids?': type('string[]').describe(
          "The IDs of the groups that the posts were retrieved from (will be null when no group IDs were used). These IDs may be a subset of the requested group IDs when a request includes group IDs for groups that are not open archives and that the current user is not a member of.  If the open_archive_groups source is used, these IDs may include the IDs of open archive groups that weren't present in the group_ids parameter of the request.\n",
        ),
        'last_listings_view?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The UTC date and time when the current user last viewed the newest posts on the All Posts page (may be null). <br /><br /> NOTE: For this to be accurate, clients must update the last_listings_view property of the current user every time the user is shown the newest posts on the All Posts page. <br /><br /> NOTE: For requests using an api key instead of oauth, this field is always null.\n',
        ),
        'num_pages?': type('number.integer').describe('The total number of pages available.'),
        'num_posts?': type('number.integer').describe('The total number of posts available.'),
        'page?': type('number.integer').describe('The page number of the posts being returned.'),
        'per_page?': type('number.integer').describe(
          'The number of posts being returned per page.',
        ),
        'posts?': type(PostSchema).array(),
        'start_index?': type('number.integer').describe(
          'The index of the first post being returned (an integer between 1 and num_posts).',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPosts: t.procedure
    .output(
      type({
        'identifier?': type('string').describe(
          'When an error or warning is returned, this will contain a short string representing the type of error or warning that occurred.  Is null on success.\n',
        ),
        'message?': type('string').describe(
          'Contains text describing the reason a post  was not successful.  Is null on success.\n',
        ),
        'preference_key?': type('string').describe(
          "Certain types of warnings can be opted out of.  These warnings will set preference_key to a string that can be  set in the preferences object by the client to opt out of that type of warning in the future (see the description of the preferences parameter for more details).  Is null for errors, success and warnings that can't be opted out of.\n",
        ),
        'result?': type('string').describe(
          "One of: success, error, warning. <br /><br /> A success result indicates that the post  was submitted successfully. Note that posts may not appear instantly after submission because the volunteer moderators of many groups may have additional automatic or manual review processes in place that can cause delays. <br /><br /> An error result indicates that there is an error with the post that should be shown to the user and the message property will contain text describing the error. <br /><br /> A warning result indicates that there is a warning about the post  to show the user and the message property will contain a string describing the warning.   A warning result doesn't prevent a post  from being submitted, to continue the submission process after a warning result, just re-submit (with the updated session object) to temporarily override that specific warning.\n",
        ),
        'session?': type({ '[string]': 'string' }).describe(
          "The updated session object that should override the client's copy of the session that was passed in the session parameter. Is null on success.\n",
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPostsAll: t.procedure
    .input(
      type({
        types: 'string',
        date_min: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        date_max: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'per_page?': 'number.integer >= 1 & number.integer <= 50',
        'page?': 'number.integer >= 1',
        'device_pixel_ratio?': 'number',
      }),
    )
    .output(type({ 'posts?': type(PostSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPostsAllChanges: t.procedure
    .input(
      type({
        date_min: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        date_max: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'per_page?': 'number.integer >= 1 & number.integer <= 50',
        'page?': 'number.integer >= 1',
      }),
    )
    .output(
      type({
        'changes?': type(
          type({
            'date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The UTC date and time when the post was changed.'),
            'post_id?': 'string',
            'type?': type('string').describe(
              'The type of change.  One of: deleted, undeleted, satisfied, promised, unpromised, withdrawn, edited, expired\n',
            ),
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPostsMultiple: t.procedure
    .input(type({ post_ids: 'string' }))
    .output(
      type({
        'forbidden?': type('string[]').describe(
          'The IDs of posts that are forbidden for the current user.',
        ),
        'not_found?': type('string[]').describe(
          "The IDs of posts that weren't found (may have been deleted or never existed).",
        ),
        'posts?': type(PostSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPostsSearch: t.procedure
    .input(
      type({
        search: 'string',
        'sort_by?': 'string',
        types: 'string',
        sources: 'string',
        'group_ids?': 'string',
        'per_page?': 'number.integer >= 1 & number.integer <= 100',
        'page?': 'number.integer >= 1',
        'device_pixel_ratio?': 'number',
        'latitude?': 'number',
        'longitude?': 'number',
        'radius?': 'number >= 0 & number <= 257500',
        'date_min?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'date_max?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'outcomes?': 'string',
        'user_state?': 'string',
        'include_reposts?': 'number.integer >= 0 & number.integer <= 1',
      }),
    )
    .output(
      type({
        'end_index?': type('number.integer').describe(
          'The index of the last post being returned (an integer between start_index and num_posts).',
        ),
        'group_ids?': type('string[]').describe(
          "The IDs of the groups that the posts were retrieved from (will be null when no group IDs were used). These IDs may be a subset of the requested group IDs when a request includes group IDs for groups that are not open archives and that the current user is not a member of.  If the open_archive_groups source is used, these IDs may include the IDs of open archive groups that weren't present in the group_ids parameter of the request.\n",
        ),
        'num_pages?': type('number.integer').describe('The total number of pages available.'),
        'num_posts?': type('number.integer').describe('The total number of posts available.'),
        'page?': type('number.integer').describe('The page number of the posts being returned.'),
        'per_page?': type('number.integer').describe(
          'The number of posts being returned per page.',
        ),
        'posts?': type(PostSearchResultSchema).array(),
        'start_index?': type('number.integer').describe(
          'The index of the first post being returned (an integer between 1 and num_posts).',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPostsPostId: t.procedure
    .input(type({ post_id: 'string' }))
    .output(PostSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPostsPostId: t.procedure
    .input(type({ post_id: 'string' }))
    .output(
      type({
        'identifier?': type('string').describe(
          'When an error or warning is returned, this will contain a short string representing the type of error or warning that occurred.  Is null on success.\n',
        ),
        'message?': type('string').describe(
          'Contains text describing the reason a post update was not successful.  Is null on success.\n',
        ),
        'preference_key?': type('string').describe(
          "Certain types of warnings can be opted out of.  These warnings will set preference_key to a string that can be  set in the preferences object by the client to opt out of that type of warning in the future (see the description of the preferences parameter for more details).  Is null for errors, success and warnings that can't be opted out of.\n",
        ),
        'result?': type('string').describe(
          "One of: success, error, warning. <br /><br /> A success result indicates that the post update was submitted successfully. Note that post updates may not appear instantly after submission because the volunteer moderators of many groups may have additional automatic or manual review processes in place that can cause delays. <br /><br /> An error result indicates that there is an error with the post that should be shown to the user and the message property will contain text describing the error. <br /><br /> A warning result indicates that there is a warning about the post update to show the user and the message property will contain a string describing the warning.   A warning result doesn't prevent a post update from being submitted, to continue the submission process after a warning result, just re-submit (with the updated session object) to temporarily override that specific warning.\n",
        ),
        'session?': type({ '[string]': 'string' }).describe(
          "The updated session object that should override the client's copy of the session that was passed in the session parameter. Is null on success.\n",
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePostsPostId: t.procedure.input(type({ post_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putPostsPostIdBookmark: t.procedure.input(type({ post_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deletePostsPostIdBookmark: t.procedure.input(type({ post_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPostsPostIdDisplay: t.procedure
    .input(type({ post_id: 'string' }))
    .output(
      type({
        'author?': UserSchema,
        'author_offer_count?': type('number.integer').describe(
          'Count of offer posts made by the post author in the last 90 days.',
        ),
        'author_posts?': type(PostSchema)
          .array()
          .describe(
            'Other active posts from the post author in the last 90 days. A maximum of 30 posts will be returned.\n',
          ),
        'author_wanted_count?': type('number.integer').describe(
          'Count of wanted posts made by the post author in the last 90 days.',
        ),
        'bookmarked?': type('boolean').describe(
          "Whether or not the current user has bookmarked this post.  Will be null for api key requests and for the current users' posts.",
        ),
        'feedback?': type(FeedbackSchema)
          .array()
          .describe('Feedback the current user has left on the post author.'),
        'groups?': type(GroupSchema).array().describe('The groups the post is published on.'),
        'post?': PostSchema,
        'replied?': type('boolean').describe(
          "Whether or not the current user has replied to this post.  Will be null for api key requests and for the current users' posts.",
        ),
        'user_can_reply?': type('boolean').describe(
          'Whether or not the current user (if any) can reply to this post. Unverified users cannot reply to posts until they verify their account.\n',
        ),
        'viewed?': type('boolean').describe(
          "Whether or not the current user has previously viewed this post.  Will be null for api key requests and for the current users' posts.",
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPostsPostIdPromise: t.procedure
    .input(type({ post_id: 'string' }))
    .output(PostSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPostsPostIdReply: t.procedure.input(type({ post_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postPostsPostIdReport: t.procedure.input(type({ post_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putPostsPostIdSatisfy: t.procedure
    .input(type({ post_id: 'string' }))
    .output(PostSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPostsPostIdShare: t.procedure.input(type({ post_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putPostsPostIdUnpromise: t.procedure
    .input(type({ post_id: 'string' }))
    .output(PostSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPostsPostIdWithdraw: t.procedure
    .input(type({ post_id: 'string' }))
    .output(PostSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
