import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AlertSchema,
  CurrentUserSchema,
  FeedbackSchema,
  GroupNoticeSchema,
  GroupSchema,
  PhotoResultSchema,
  PostSchema,
  PostSearchResultSchema,
  UserSchema,
} from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsersMe: t.procedure.output(CurrentUserSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putUsersMe: t.procedure.output(CurrentUserSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersMeAlerts: t.procedure.output(type(AlertSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putUsersMeAlerts: t.procedure.output(AlertSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteUsersMeAlertsAlertId: t.procedure.input(type({ alert_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUsersMeEmail: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putUsersMeEmailNotBouncing: t.procedure.output(CurrentUserSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersMeGroups: t.procedure
    .input(type({ 'membership?': 'string' }))
    .output(type(GroupSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersMeLocation: t.procedure.output(CurrentUserSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersMeNotices: t.procedure
    .input(type({ 'group_ids?': 'string' }))
    .output(type(GroupNoticeSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersMePostLocations: t.procedure
    .output(
      type(
        type({
          'latitude?': 'number',
          'longitude?': 'number',
          'name?': type('string').describe('The location name used when submitting new posts.'),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersMePostLocations: t.procedure
    .output(
      type(
        type({
          'latitude?': 'number',
          'longitude?': 'number',
          'name?': type('string').describe('The location name used when submitting new posts.'),
        }),
      ).array(),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersMePosts: t.procedure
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
  getUsersMePostsSearch: t.procedure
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
  postUsersMeProfileImage: t.procedure
    .output(type({ 'photo?': PhotoResultSchema, 'user?': CurrentUserSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersMeProfileImages: t.procedure
    .output(
      type(
        type({
          'image?': type('string').describe('An image URL.'),
          'source?': type('string').describe(
            "The source of the image.  Currently one of: gravatar, facebook, google <br /><br /> NOTE: Additional sources may be added in the future (eg. 'trashnothing' when support for uploading custom profile images is added) so clients should take care to support arbitrary sources being returned.\n",
          ),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersMeResendVerification: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUsersMeResetPassword: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUsersReport: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersUserId: t.procedure
    .input(type({ user_id: 'string' }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdDisplay: t.procedure
    .input(type({ user_id: 'string' }))
    .output(
      type({
        'feedback?': type(FeedbackSchema)
          .array()
          .describe('Feedback the current user has left on the user.'),
        'offer_count?': type('number.integer').describe(
          'Count of offer posts made by the user in the last 90 days.',
        ),
        'posts?': type(PostSchema)
          .array()
          .describe(
            'Other active posts from the user in the last 90 days. A maximum of 30 posts will be returned.\n',
          ),
        'user?': UserSchema,
        'wanted_count?': type('number.integer').describe(
          'Count of wanted posts made by the user in the last 90 days.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdFeedback: t.procedure
    .input(type({ user_id: 'string' }))
    .output(type({ 'feedback?': FeedbackSchema, 'user?': UserSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdFeedback: t.procedure
    .input(type({ user_id: 'string' }))
    .output(type({ 'user?': UserSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdPosts: t.procedure
    .input(
      type({
        user_id: 'string',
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
  getUsersUserIdPostsSearch: t.procedure
    .input(
      type({
        user_id: 'string',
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
  getUsersUserIdProfileImage: t.procedure
    .input(type({ user_id: 'string', 'default?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
