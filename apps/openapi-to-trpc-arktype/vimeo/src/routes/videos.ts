import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AlbumSchema,
  CategorySchema,
  ChannelSchema,
  CommentSchema,
  CreditSchema,
  DomainSchema,
  PictureSchema,
  TagSchema,
  TextTrackSchema,
  UserSchema,
  VideoSchema,
  VideoVersionsSchema,
} from '../components'

const t = initTRPC.create()

export const videosRouter = t.router({
  getVideos: t.procedure
    .input(
      type({
        'direction?': "'asc' | 'desc'",
        'filter?':
          "'CC' | 'CC-BY' | 'CC-BY-NC' | 'CC-BY-NC-ND' | 'CC-BY-NC-SA' | 'CC-BY-ND' | 'CC-BY-SA' | 'CC0' | 'categories' | 'duration' | 'in-progress' | 'minimum_likes' | 'trending' | 'upload_date'",
        'links?': 'string',
        'page?': 'number',
        'per_page?': 'number',
        query: 'string',
        'sort?':
          "'alphabetical' | 'comments' | 'date' | 'duration' | 'likes' | 'plays' | 'relevant'",
        'uris?': 'string',
      }),
    )
    .output(type(VideoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoId: t.procedure
    .input(type({ video_id: 'number' }))
    .output(VideoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVideosVideoId: t.procedure.input(type({ video_id: 'number' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchVideosVideoId: t.procedure
    .input(
      type({
        video_id: 'number',
        'content_rating?': type('string[]').describe(
          'A list of values describing the content in this video. Find the full list in the [`/contentratings`](https://developer.vimeo.com/api/reference/videos#get_content_ratings) endpoint.',
        ),
        'description?': type('string').describe('The description of the video.'),
        'embed?': type({
          'buttons?': type({
            'embed?': type('boolean').describe(
              'Whether to show the embed button on the embeddable player.',
            ),
            'fullscreen?': type('boolean').describe(
              'Whether to show the fullscreen button on the embeddable player.',
            ),
            'hd?': type('boolean').describe(
              'Whether to show the fullscreen button on the embeddable player.',
            ),
            'like?': type('boolean').describe(
              'Whether to show the like button on the embeddable player.',
            ),
            'scaling?': type('boolean').describe(
              'Whether to show the scaling button on the embeddable player in fullscreen mode.',
            ),
            'share?': type('boolean').describe(
              'Whether to show the share button on the embeddable player.',
            ),
            'watchlater?': type('boolean').describe(
              'Whether to show the watch later button on the embeddable player.',
            ),
          }),
          'color?': type('string').describe('The main color of the embeddable player.'),
          'logos?': type({
            'custom?': type({
              'active?': type('boolean').describe(
                'Whether to show the active custom logo on the embeddable player.',
              ),
              'link?': type('string').describe(
                'The URL that loads when the user clicks the custom logo.',
              ),
              'sticky?': type('boolean').describe(
                'Whether the custom logo is always visible on the embeddable player (`true`) or whether the logo appears and disappears with the rest of the UI (`false`).',
              ),
            }),
            'vimeo?': type('boolean').describe(
              'Whether to show the Vimeo logo on the embeddable player.',
            ),
          }),
          'playbar?': type('boolean').describe(
            'Whether to show the playbar on the embeddable player.',
          ),
          'title?': type({
            'name?': type("'hide' | 'show' | 'user'").describe(
              'How to handle the video title in the title bar of the embeddable player.\n\nOption descriptions:\n * `hide` - Hide the video title.\n * `show` - Show the video title.\n * `user` - Enable the user to decide.\n',
            ),
            'owner?': type("'hide' | 'show' | 'user'").describe(
              'How to handle the owner information in the title bar of the embeddable player.\n\nOption descriptions:\n * `hide` - Hide the owner info.\n * `show` - Show the owner info.\n * `user` - Enable the user to decide.\n',
            ),
            'portrait?': type("'hide' | 'show' | 'user'").describe(
              'How to handle the owner portrait in the title bar of the embeddable player.\n\nOption descriptions:\n * `hide` - Hide the portrait.\n * `show` - Show the portrait.\n * `user` - Enable the user to decide.\n',
            ),
          }),
          'volume?': type('boolean').describe(
            'Whether to show the volume selector on the embeddable player.',
          ),
        }),
        'license?': type(
          "'by' | 'by-nc' | 'by-nc-nd' | 'by-nc-sa' | 'by-nd' | 'by-sa' | 'cc0'",
        ).describe('The Creative Commons license under which the video is offered.'),
        'locale?': type('string').describe(
          "The video's default language. For a full list of supported languages, use the [`/languages?filter=texttracks`](https://developer.vimeo.com/api/reference/videos#get_languages) endpoint.",
        ),
        'name?': type('string').describe('The title of the video.'),
        'password?': type('string').describe(
          'The password. When you set **privacy.view** to `password`, you must provide the password as an additional parameter.',
        ),
        'privacy?': type({
          'add?': type('boolean').describe(
            'Whether a user can add the video to an album, channel, or group.',
          ),
          'comments?': type("'anybody' | 'contacts' | 'nobody'").describe(
            'The privacy level required to comment on the video.',
          ),
          'download?': type('boolean').describe(
            'Whether a user can download the video. Not available to Vimeo Basic members.',
          ),
          'embed?': type("'private' | 'public' | 'whitelist'").describe(
            "The video's embed setting. Specify the `whitelist` value if you want to provide a list of all valid embed domains; see our [Interacting with Videos](https://developer.vimeo.com/api/guides/videos/interact#set-off-site-privacy) guide for more information.",
          ),
          'view?': type(
            "'anybody' | 'contacts' | 'disable' | 'nobody' | 'password' | 'unlisted' | 'users'",
          ).describe(
            "The video's privacy setting. When this value is `users`, `application/json` is the only valid content type. Also, Vimeo Basic members can't set this value to `disable` or `unlisted`.",
          ),
        }),
        'review_page?': type({
          'active?': type('boolean').describe('Whether to enable video review.'),
        }),
        'spatial?': type({
          'director_timeline?': type(
            type({
              pitch: type('number').describe(
                'The 360 director timeline pitch. This value must be between −90 and 90. Required only when **spatial.director_timeline** is defined.',
              ),
              'roll?': type('number').describe('The 360 director timeline roll.'),
              time_code: type('number').describe(
                'The 360 director timeline time code. Required only when **spatial.director_timeline** is defined.',
              ),
              yaw: type('number').describe(
                'The 360 director timeline yaw. This value must be between 0 and 360. Required only when **spatial.director_timeline** is defined.',
              ),
            }),
          )
            .array()
            .describe('An array representing the 360 director timeline.'),
          'field_of_view?': type('number').describe(
            'The 360 field of view. This value must be between 30 and 90. The default is 50.',
          ),
          'projection?': type(
            "'cubical' | 'cylindrical' | 'dome' | 'equirectangular' | 'pyramid'",
          ).describe('The 360 spatial projection.'),
          'stereo_format?': type("'left-right' | 'mono' | 'top-bottom'").describe(
            'The 360 spatial stereo format.',
          ),
        }),
      }),
    )
    .output(VideoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdAvailableAlbums: t.procedure
    .input(type({ video_id: 'number', 'page?': 'number', 'per_page?': 'number' }))
    .output(type(AlbumSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdAvailableChannels: t.procedure
    .input(type({ video_id: 'number' }))
    .output(type(ChannelSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdCategories: t.procedure
    .input(type({ video_id: 'number' }))
    .output(type(CategorySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVideosVideoIdCategories: t.procedure
    .input(
      type({
        video_id: 'number',
        category: type('string[]').describe(
          "The array of the names of the categories that you're suggesting.",
        ),
      }),
    )
    .output(CategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdComments: t.procedure
    .input(
      type({
        video_id: 'number',
        'direction?': "'asc' | 'desc'",
        'page?': 'number',
        'per_page?': 'number',
      }),
    )
    .output(type(CommentSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVideosVideoIdComments: t.procedure
    .input(type({ video_id: 'number', text: type('string').describe('The text of the comment.') }))
    .output(CommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdCommentsCommentId: t.procedure
    .input(type({ comment_id: 'number', video_id: 'number' }))
    .output(CommentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVideosVideoIdCommentsCommentId: t.procedure
    .input(type({ comment_id: 'number', video_id: 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchVideosVideoIdCommentsCommentId: t.procedure
    .input(
      type({
        comment_id: 'number',
        video_id: 'number',
        text: type('string').describe('The new comment text.'),
      }),
    )
    .output(CommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdCommentsCommentIdReplies: t.procedure
    .input(
      type({ comment_id: 'number', video_id: 'number', 'page?': 'number', 'per_page?': 'number' }),
    )
    .output(type(CommentSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVideosVideoIdCommentsCommentIdReplies: t.procedure
    .input(
      type({
        comment_id: 'number',
        video_id: 'number',
        text: type('string').describe('The reply to the comment.'),
      }),
    )
    .output(CommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdCredits: t.procedure
    .input(
      type({
        video_id: 'number',
        'direction?': "'asc' | 'desc'",
        'page?': 'number',
        'per_page?': 'number',
        'query?': 'string',
        'sort?': "'alphabetical' | 'date'",
      }),
    )
    .output(type(CreditSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVideosVideoIdCredits: t.procedure
    .input(
      type({
        video_id: 'number',
        email: type('string').describe('The email address of the credited person.'),
        name: type('string').describe('The name of the credited person.'),
        role: type('string').describe('The role of the credited person.'),
        user_uri: type('string').describe('The Vimeo URI of the credited person.'),
      }),
    )
    .output(CreditSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdCreditsCreditId: t.procedure
    .input(type({ credit_id: 'number', video_id: 'number' }))
    .output(CreditSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVideosVideoIdCreditsCreditId: t.procedure
    .input(type({ credit_id: 'number', video_id: 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchVideosVideoIdCreditsCreditId: t.procedure
    .input(
      type({
        credit_id: 'number',
        video_id: 'number',
        'name?': type('string').describe('The name of the credited person.'),
        'role?': type('string').describe('The role of the credited person.'),
      }),
    )
    .output(CreditSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdLikes: t.procedure
    .input(
      type({
        video_id: 'number',
        'direction?': "'asc' | 'desc'",
        'page?': 'number',
        'per_page?': 'number',
        'sort?': "'alphabetical' | 'date'",
      }),
    )
    .output(type(UserSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdPictures: t.procedure
    .input(type({ video_id: 'number', 'page?': 'number', 'per_page?': 'number' }))
    .output(type(PictureSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVideosVideoIdPictures: t.procedure
    .input(
      type({
        video_id: 'number',
        'active?': type('boolean').describe(
          'Whether the image created by the **time** field should be the default thumbnail for the video.',
        ),
        'time?': type('number').describe(
          'Creates an image of the video from the given time offset.',
        ),
      }),
    )
    .output(PictureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdPicturesPictureId: t.procedure
    .input(type({ picture_id: 'number', video_id: 'number' }))
    .output(PictureSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVideosVideoIdPicturesPictureId: t.procedure
    .input(type({ picture_id: 'number', video_id: 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchVideosVideoIdPicturesPictureId: t.procedure
    .input(
      type({
        picture_id: 'number',
        video_id: 'number',
        'active?': type('boolean').describe('Whether this thumbnail is the default.'),
      }),
    )
    .output(PictureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdPresetsPresetId: t.procedure
    .input(type({ preset_id: 'number', video_id: 'number' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVideosVideoIdPresetsPresetId: t.procedure
    .input(type({ preset_id: 'number', video_id: 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVideosVideoIdPresetsPresetId: t.procedure
    .input(type({ preset_id: 'number', video_id: 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdPrivacyDomains: t.procedure
    .input(type({ video_id: 'number', 'page?': 'number', 'per_page?': 'number' }))
    .output(type(DomainSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVideosVideoIdPrivacyDomainsDomain: t.procedure
    .input(type({ domain: 'string', video_id: 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVideosVideoIdPrivacyDomainsDomain: t.procedure
    .input(type({ domain: 'string', video_id: 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdPrivacyUsers: t.procedure
    .input(type({ video_id: 'number', 'page?': 'number', 'per_page?': 'number' }))
    .output(type(UserSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVideosVideoIdPrivacyUsers: t.procedure
    .input(type({ video_id: 'number' }))
    .output(type(UserSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVideosVideoIdPrivacyUsersUserId: t.procedure
    .input(type({ user_id: 'number', video_id: 'number' }))
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVideosVideoIdPrivacyUsersUserId: t.procedure
    .input(type({ user_id: 'number', video_id: 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdTags: t.procedure
    .input(type({ video_id: 'number' }))
    .output(type(TagSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVideosVideoIdTags: t.procedure
    .input(
      type({
        video_id: 'number',
        name: type('string').describe(
          'The name of the tag to apply. Specify multiple tag names as a batch request; see [Using Common Formats and Parameters](https://developer.vimeo.com/api/common-formats#working-with-batch-requests) for details.',
        ),
        'page?': type('number').describe('The page number of the results to show.'),
        'per_page?': type('number').describe(
          'The number of items to show on each page of results, up to a maximum of 100.',
        ),
      }),
    )
    .output(type(TagSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdTagsWord: t.procedure
    .input(type({ video_id: 'number', word: 'string' }))
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVideosVideoIdTagsWord: t.procedure
    .input(type({ video_id: 'number', word: 'string' }))
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVideosVideoIdTagsWord: t.procedure
    .input(type({ video_id: 'number', word: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdTexttracks: t.procedure
    .input(type({ video_id: 'number' }))
    .output(type(TextTrackSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVideosVideoIdTexttracks: t.procedure
    .input(
      type({
        video_id: 'number',
        'active?': type('boolean').describe(
          'Whether the current text track is the *active text track*, or the one that appears in the player. Only one text track per language and type can be active.',
        ),
        language: type('string').describe(
          'The language of the text track. For a full list of supported language, use the [`/languages?filter=texttracks`](https://developer.vimeo.com/api/reference/videos#get_languages) endpoint.',
        ),
        name: type('string').describe('The name of the text track.'),
        type: type("'captions' | 'chapters' | 'descriptions' | 'metadata' | 'subtitles'").describe(
          'The type of the text track.',
        ),
      }),
    )
    .output(TextTrackSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdTexttracksTexttrackId: t.procedure
    .input(type({ texttrack_id: 'number', video_id: 'number' }))
    .output(TextTrackSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVideosVideoIdTexttracksTexttrackId: t.procedure
    .input(type({ texttrack_id: 'number', video_id: 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchVideosVideoIdTexttracksTexttrackId: t.procedure
    .input(
      type({
        texttrack_id: 'number',
        video_id: 'number',
        'active?': type('boolean').describe(
          'Whether the current text track is the active text track, or the one that appears in the player. Only one text track per language and per type can be active.',
        ),
        'language?': type('string').describe(
          'The language of the text track. For a full list of supported languages, use the [`/languages?filter=texttracks`](https://developer.vimeo.com/api/reference/videos#get_languages) endpoint.',
        ),
        'name?': type('string').describe('The name of the text track.'),
        'type?': type(
          "'captions' | 'chapters' | 'descriptions' | 'metadata' | 'subtitles'",
        ).describe('The type of the text track.'),
      }),
    )
    .output(TextTrackSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVideosVideoIdTimelinethumbnails: t.procedure
    .input(type({ video_id: 'number' }))
    .output(PictureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdTimelinethumbnailsThumbnailId: t.procedure
    .input(type({ thumbnail_id: 'number', video_id: 'number' }))
    .output(PictureSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVideosVideoIdVersions: t.procedure
    .input(
      type({
        video_id: 'number',
        file_name: type('string').describe('The name of the version'),
        upload: type({
          approach: type("'post' | 'pull' | 'streaming' | 'tus'").describe(
            'The approach by which to upload the version.',
          ),
          'link?': type('string').describe(
            'When **upload.approach** is `pull`, the public URL from which to download the version. This URL must be valid for at least 24 hours.',
          ),
          'redirect_url?': type('string').describe(
            "When **upload.approach** is `post`, the app's redirect URL.",
          ),
          'size?': type('string').describe('The upload size of the version.'),
        }),
      }),
    )
    .output(VideoVersionsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdVideos: t.procedure
    .input(
      type({
        video_id: 'number',
        'filter?': "'related'",
        'page?': 'number',
        'per_page?': 'number',
      }),
    )
    .output(type(VideoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
