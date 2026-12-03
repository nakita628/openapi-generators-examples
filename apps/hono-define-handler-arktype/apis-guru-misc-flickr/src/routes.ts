import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AlbumSchema = type({
  'can_comment?': 'boolean',
  'count_comments?': 'number',
  'count_views?': 'number',
  'date_create?': 'number',
  'date_update?': 'number',
  'description?': 'string',
  'farm?': 'string',
  'id?': 'string',
  'photos?': 'number',
  'primary?': 'string',
  'secret?': 'string',
  'server?': 'string',
  'title?': 'string',
  'videos?': 'number',
})

export type Album = typeof AlbumSchema.infer

export const ContextPhotoSchema = type({
  'farm?': 'string',
  'id?': 'string',
  'is_faved?': 'boolean',
  'license?': 'number.integer',
  'media?': 'string',
  'owner?': 'string',
  'safe?': 'boolean',
  'secret?': 'string',
  'server?': 'string',
  'thumb?': 'string',
  'title?': 'string',
  'url?': 'string',
})

export type ContextPhoto = typeof ContextPhotoSchema.infer

export const ContextPhotosSchema = type({ 'photos?': type(ContextPhotoSchema).array() })

export type ContextPhotos = typeof ContextPhotosSchema.infer

export const CoverSchema = type({
  'farm?': 'string',
  'id?': 'string',
  'isfamily?': 'boolean',
  'isfriend?': 'boolean',
  'ispublic?': 'boolean',
  'owner?': 'string',
  'secret?': 'string',
  'server?': 'string',
  'title?': 'string',
  'y?': 'string',
})

export type Cover = typeof CoverSchema.infer

export const PhotoURLsSchema = type({
  'h?': 'string',
  'l?': 'string',
  's?': 'string',
  't?': 'string',
})

export type PhotoURLs = typeof PhotoURLsSchema.infer

export const GroupSchema = type({
  'blast?': type({ '_content?': 'string', 'date_blast_added?': 'string', 'user_id?': 'string' }),
  'cover?': CoverSchema,
  'coverphoto_farm?': 'string',
  'coverphoto_server?': 'string',
  'coverphoto_url?': PhotoURLsSchema,
  'description?': type({ '_content?': 'string' }),
  'iconfarm?': 'string',
  'iconserver?': 'string',
  'id?': 'string',
  'is_admin?': 'boolean',
  'is_member?': 'boolean',
  'is_moderator?': 'boolean',
  'ispoolmoderated?': 'boolean',
  'lang?': 'string',
  'members?': type({ '_content?': 'string' }),
  'name?': type({ '_content?': 'string' }),
  'path_alias?': 'string',
  'pool_count?': type({ '_content?': 'string' }),
  'pool_rows?': 'number.integer',
  'privacy?': type({ '_content?': 'string' }),
  'restrictions?': type({
    'art_ok?': 'boolean',
    'has_geo?': 'boolean',
    'images_ok?': 'boolean',
    'moderate_ok?': 'boolean',
    'photos_ok?': 'boolean',
    'restricted_ok?': 'boolean',
    'safe_ok?': 'boolean',
    'screens_ok?': 'boolean',
    'videos_ok?': 'boolean',
  }),
  'roles?': type({ 'admin?': 'string', 'member?': 'string', 'moderator?': 'string' }),
  'rules?': type({ '_content?': 'string' }),
  'throttle?': type({ 'count?': 'number.integer', 'mode?': 'string', 'remaining?': 'string' }),
  'topic_count?': type({ '_content?': 'string' }),
})

export type Group = typeof GroupSchema.infer

export const NoteSchema = type({ 'description?': 'string' })

export type Note = typeof NoteSchema.infer

export const OwnerSchema = type({
  'iconfarm?': 'string',
  'iconserver?': 'string',
  'is_ad_free?': 'boolean',
  'ispro?': 'boolean',
  'location?': 'string',
  'noindexfollow?': 'boolean',
  'nsid?': 'string',
  'path_alias?': 'string',
  'realname?': 'string',
  'username?': 'string',
})

export type Owner = typeof OwnerSchema.infer

export const PersonSchema = type({
  'can_buy_pro?': 'boolean',
  'cover?': CoverSchema,
  'coverphoto?': PhotoURLsSchema,
  'coverphoto_farm?': 'string',
  'coverphoto_server?': 'string',
  'description?': type({ '_content?': 'string' }),
  'disable_keyboard_shortcuts?': type({ '_content?': 'string' }),
  'expire?': 'boolean',
  'has_stats?': 'boolean',
  'iconfarm?': 'string',
  'iconserver?': 'string',
  'id?': 'string',
  'is_ad_free?': 'boolean',
  'ispro?': 'boolean',
  'location?': type({ '_content?': 'string' }),
  'mbox_sha1sum?': type({ '_content?': 'string' }),
  'mobileurl?': type({ '_content?': 'string' }),
  'nsid?': 'string',
  'path_alias?': 'string',
  'photos?': type({
    'count?': type({ '_content?': 'string' }),
    'firstdate?': type({ '_content?': 'string' }),
    'firstdatetaken?': type({ '_content?': 'string' }),
    'views?': type({ '_content?': 'string' }),
  }),
  'photosurl?': type({ '_content?': 'string' }),
  'profileurl?': type({ '_content?': 'string' }),
  'realname?': type({ '_content?': 'string' }),
  'timezone?': type({ 'label?': 'string', 'offset?': 'string', 'timezone_id?': 'string' }),
  'unread_messages?': type({ '_content?': 'string' }),
  'user_secret?': 'string',
  'username?': type({ '_content?': 'string' }),
  'yintl?': 'string',
})

export type Person = typeof PersonSchema.infer

export const TagSchema = type({
  '_content?': 'string',
  'author?': 'string',
  'authorname?': 'string',
  'id?': 'string',
  'machine_tag?': 'boolean',
  'raw?': 'string',
})

export type Tag = typeof TagSchema.infer

export const URLSchema = type({ '_content?': 'string', 'type?': 'string' })

export type URL = typeof URLSchema.infer

export const PhotoSchema = type({
  'comments?': type({ '_content?': 'string' }),
  'dates?': type({
    'lastupdate?': 'string',
    'posted?': 'string',
    'taken?': 'string',
    'takengranularity?': 'string',
    'takenunknown?': 'boolean',
  }),
  'dateuploaded?': 'string',
  'description?': type({ '_content?': 'string' }),
  'editability?': type({ 'canaddmeta?': 'boolean', 'cancomment?': 'boolean' }),
  'farm?': 'string',
  'id?': 'string',
  'isfavorite?': 'boolean',
  'license?': 'string',
  'media?': 'string',
  'notes?': type({ 'note?': type(NoteSchema).array() }),
  'originalsecret?': 'string',
  'owner?': OwnerSchema,
  'people?': type({ 'haspeople?': 'boolean' }),
  'permissions?': type({ 'permaddmeta?': 'string', 'permcomment?': 'string' }),
  'publiceditability?': type({ 'canaddmeta?': 'boolean', 'cancomment?': 'boolean' }),
  'rotation?': 'string',
  'safe?': 'boolean',
  'safety_level?': 'string',
  'secret?': 'string',
  'server?': 'string',
  'tags?': type({ 'tag?': type(TagSchema).array() }),
  'title?': type({ '_content?': 'string' }),
  'urls?': type({ 'url?': type(URLSchema).array() }),
  'usage?': type({
    'canblog?': 'boolean',
    'candownload?': 'boolean',
    'canprint?': 'boolean',
    'canshare?': 'boolean',
  }),
  'views?': 'string',
  'visibility?': type({ 'isfamily?': 'boolean', 'isfriend?': 'boolean', 'ispublic?': 'boolean' }),
})

export type Photo = typeof PhotoSchema.infer

export const SizeSchema = type({
  'height?': 'number',
  'label?': 'string',
  'media?': 'string',
  'source?': 'string',
  'url?': 'string',
  'width?': 'number',
})

export type Size = typeof SizeSchema.infer

export const StatSchema = type('string')

export type Stat = typeof StatSchema.infer

export const TopicSchema = type({
  'author?': 'string',
  'author_is_deleted?': 'boolean',
  'author_path_alias?': 'string',
  'authorname?': 'string',
  'can_delete?': 'boolean',
  'can_edit?': 'boolean',
  'can_reply?': 'boolean',
  'count_replies?': 'number.integer',
  'datecreate?': 'string',
  'datelastpost?': 'string',
  'iconfarm?': 'string',
  'iconserver?': 'string',
  'id?': 'string',
  'is_locked?': 'boolean',
  'is_pro?': 'boolean',
  'is_sticky?': 'boolean',
  'last_reply?': 'string',
  'lastedit?': 'string',
  'message?': type({ '_content?': 'string' }),
  'role?': 'string',
  'subject?': 'string',
})

export type Topic = typeof TopicSchema.infer

export const TopicReplySchema = type({
  'author?': 'string',
  'author_is_deleted?': 'boolean',
  'author_path_alias?': 'string',
  'authorname?': 'string',
  'can_delete?': 'boolean',
  'can_edit?': 'boolean',
  'datecreate?': 'string',
  'iconfarm?': 'string',
  'iconserver?': 'string',
  'id?': 'string',
  'is_pro?': 'boolean',
  'lastedit?': 'string',
  'message?': type({ '_content?': 'string' }),
})

export type TopicReply = typeof TopicReplySchema.infer

export const getOauthAccessTokenHandler = defineHandler({
  query: {
    '~standard': type({
      oauth_consumer_key: 'string',
      oauth_nonce: 'string',
      oauth_timestamp: type('string').and(/^[0-9]+$/),
      oauth_signature_method: 'string',
      oauth_version: 'string',
      oauth_signature: 'string',
      oauth_verifier: 'string',
      oauth_token: 'string',
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const getOauthRequestTokenHandler = defineHandler({
  query: {
    '~standard': type({
      oauth_consumer_key: 'string',
      oauth_nonce: 'string',
      oauth_timestamp: type('string').and(/^[0-9]+$/),
      oauth_signature_method: 'string',
      oauth_version: 'string',
      oauth_signature: 'string',
      oauth_callback: type('string').and(/^http.*$/),
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const getRestMethodFlickrFavoritesGetContextHandler = defineHandler({
  query: {
    '~standard': type({
      api_key: 'string',
      photo_id: type('string').and(/^[0-9]+$/),
      'user_id?': type('string').and(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'count?': type({ '_content?': 'string' }),
      'nextphoto?': ContextPhotoSchema,
      'prevphoto?': ContextPhotoSchema,
      'stat?': StatSchema,
    })['~standard'],
  },
})

export const getRestMethodFlickrFavoritesGetListHandler = defineHandler({
  query: {
    '~standard': type({
      api_key: 'string',
      user_id: 'string',
      'min_fave_date?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'max_fave_date?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'page?': 'number',
      'pages?': 'number',
      'perpage?': 'number',
      'photos?': type(PhotoSchema).array(),
      'total?': 'number',
    })['~standard'],
  },
})

export const getRestMethodFlickrGalleriesGetPhotosHandler = defineHandler({
  query: { '~standard': type({ api_key: 'string', gallery_id: 'string' })['~standard'] },
  response: { '~standard': type({ 'photos?': type(PhotoSchema).array() })['~standard'] },
})

export const getRestMethodFlickrGroupsDiscussRepliesGetInfoHandler = defineHandler({
  query: {
    '~standard': type({
      api_key: 'string',
      'group_id?': type('string').and(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/),
      topic_id: type('string').and(/^[0-9]+$/),
      reply_id: type('string').and(/^[0-9]+$/),
    })['~standard'],
  },
  response: { '~standard': type({ 'reply?': TopicReplySchema, 'stat?': StatSchema })['~standard'] },
})

export const getRestMethodFlickrGroupsDiscussTopicsGetInfoHandler = defineHandler({
  query: {
    '~standard': type({
      api_key: 'string',
      'group_id?': type('string').and(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/),
      topic_id: type('string').and(/^[0-9]+$/),
    })['~standard'],
  },
  response: { '~standard': type({ 'stat?': StatSchema, 'topic?': TopicSchema })['~standard'] },
})

export const getRestMethodFlickrGroupsDiscussTopicsGetListHandler = defineHandler({
  query: {
    '~standard': type({
      api_key: 'string',
      'group_id?': type('string').and(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'iconfarm?': 'number',
      'iconserver?': 'number',
      'ispoolmoderated?': 'boolean',
      'lang?': 'string',
      'members?': 'number',
      'name?': 'string',
      'page?': 'number',
      'pages?': 'number',
      'per_page?': 'number',
      'privacy?': 'number',
      'topics?': type(TopicSchema).array(),
      'total?': 'number',
    })['~standard'],
  },
})

export const getRestMethodFlickrGroupsGetInfoHandler = defineHandler({
  query: {
    '~standard': type({
      api_key: 'string',
      'group_id?': type('string').and(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/),
      'group_path_alias?': 'string',
      'lang?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({ 'group?': GroupSchema, 'stat?': StatSchema })['~standard'] },
})

export const getRestMethodFlickrGroupsPoolsGetContextHandler = defineHandler({
  query: {
    '~standard': type({
      api_key: 'string',
      photo_id: type('string').and(/^[0-9]+$/),
      'group_id?': type('string').and(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'count?': type({ '_content?': 'string' }),
      'nextphoto?': ContextPhotoSchema,
      'prevphoto?': ContextPhotoSchema,
      'stat?': StatSchema,
    })['~standard'],
  },
})

export const getRestMethodFlickrGroupsPoolsGetPhotosHandler = defineHandler({
  query: {
    '~standard': type({
      api_key: 'string',
      'group_id?': type('string').and(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/),
    })['~standard'],
  },
  response: { '~standard': type({ 'photos?': type(PhotoSchema).array() })['~standard'] },
})

export const getRestMethodFlickrPeopleGetInfoHandler = defineHandler({
  query: {
    '~standard': type({
      api_key: 'string',
      'user_id?': type('string').and(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/),
    })['~standard'],
  },
  response: { '~standard': type({ 'person?': PersonSchema, 'stat?': StatSchema })['~standard'] },
})

export const getRestMethodFlickrPeopleGetPhotosHandler = defineHandler({
  query: {
    '~standard': type({
      api_key: 'string',
      user_id: 'string',
      'safe_search?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'min_upload_date?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'max_upload_date?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'min_taken_date?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'max_taken_date?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'content_type?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'privacy_filter?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'page?': 'number',
      'pages?': 'number',
      'perpage?': 'number',
      'photos?': type(PhotoSchema).array(),
      'total?': 'number',
    })['~standard'],
  },
})

export const getRestMethodFlickrPhotolistGetContextHandler = defineHandler({
  query: {
    '~standard': type({
      api_key: 'string',
      photo_id: type('string').and(/^[0-9]+$/),
      photolist_id: 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'count?': type({ '_content?': 'string' }),
      'nextphoto?': ContextPhotoSchema,
      'prevphoto?': ContextPhotoSchema,
      'stat?': StatSchema,
    })['~standard'],
  },
})

export const getRestMethodFlickrPhotosGetContextHandler = defineHandler({
  query: {
    '~standard': type({ api_key: 'string', photo_id: type('string').and(/^[0-9]+$/) })['~standard'],
  },
  response: {
    '~standard': type({
      'count?': type({ '_content?': 'string' }),
      'nextphoto?': ContextPhotoSchema,
      'prevphoto?': ContextPhotoSchema,
      'stat?': StatSchema,
    })['~standard'],
  },
})

export const getRestMethodFlickrPhotosGetExifHandler = defineHandler({
  query: {
    '~standard': type({
      api_key: 'string',
      photo_id: type('string').and(/^[0-9]+$/),
      'secret?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'photo?': type({
        'camera?': 'string',
        'exif?': type(
          type({
            'label?': 'string',
            'raw?': type({ '_content?': 'string' }),
            'tag?': 'string',
            'tagspace?': 'string',
            'tagspaceid?': 'string',
          }),
        ).array(),
        'farm?': 'string',
        'id?': 'string',
        'secret?': 'string',
        'server?': 'string',
      }),
      'stat?': StatSchema,
    })['~standard'],
  },
})

export const getRestMethodFlickrPhotosGetInfoHandler = defineHandler({
  query: {
    '~standard': type({ api_key: 'string', photo_id: type('string').and(/^[0-9]+$/) })['~standard'],
  },
  response: { '~standard': type({ 'photo?': PhotoSchema, 'stat?': StatSchema })['~standard'] },
})

export const getRestMethodFlickrPhotosGetSizesHandler = defineHandler({
  query: {
    '~standard': type({ api_key: 'string', photo_id: type('string').and(/^[0-9]+$/) })['~standard'],
  },
  response: {
    '~standard': type({
      'sizes?': type({
        'canblog?': 'number',
        'candownload?': 'number',
        'canprint?': 'number',
        'sizes?': type(SizeSchema).array(),
      }),
      'stat?': StatSchema,
    })['~standard'],
  },
})

export const getRestMethodFlickrPhotosLicensesGetInfoHandler = defineHandler({
  query: { '~standard': type({ api_key: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'licenses?': type({
        'license?': type(
          type({ 'id?': 'number.integer', 'name?': 'string', 'url?': 'string' }),
        ).array(),
      }),
      'stat?': StatSchema,
    })['~standard'],
  },
})

export const getRestMethodFlickrPhotosSearchHandler = defineHandler({
  query: {
    '~standard': type({
      api_key: 'string',
      'text?': 'string',
      'tags?': 'string',
      'user_id?': 'string',
      'min_upload_date?': 'string',
      'max_upload_date?': 'string',
      'min_taken_date?': 'string',
      'max_taken_date?': 'string',
      'license?': 'string',
      'sort?': 'string',
      'privacy_filter?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'bbox?': 'string',
      'accuracy?': 'string',
      'safe_search?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'content_type?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'machine_tags?': 'string',
      'machine_tag_mode?': 'string',
      'group_id?': 'string',
      'contacts?': 'string',
      'woe_id?': 'string',
      'place_id?': 'string',
      'media?': 'string',
      'has_geo?': 'string',
      'geo_context?': 'string',
      'lat?': 'string',
      'lon?': 'string',
      'radius?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'radius_units?': 'string',
      'is_commons?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'in_gallery?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'is_getty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'page?': 'number',
      'pages?': 'number',
      'perpage?': 'number',
      'photos?': type(PhotoSchema).array(),
      'total?': 'number',
    })['~standard'],
  },
})

export const getRestMethodFlickrPhotosetsGetContextHandler = defineHandler({
  query: {
    '~standard': type({
      api_key: 'string',
      photo_id: type('string').and(/^[0-9]+$/),
      'photoset_id?': type('string').and(/^[0-9]+$/),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'count?': type({ '_content?': 'string' }),
      'nextphoto?': ContextPhotoSchema,
      'prevphoto?': ContextPhotoSchema,
      'stat?': StatSchema,
    })['~standard'],
  },
})

export const getRestMethodFlickrPhotosetsGetListHandler = defineHandler({
  query: {
    '~standard': type({
      api_key: 'string',
      user_id: 'string',
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'page?': 'number',
      'pages?': 'number',
      'perpage?': 'number',
      'photosets?': type(AlbumSchema).array(),
      'total?': 'number',
    })['~standard'],
  },
})

export const getRestMethodFlickrPhotosetsGetPhotosHandler = defineHandler({
  query: {
    '~standard': type({ api_key: 'string', photoset_id: type('string').and(/^[0-9]+$/) })[
      '~standard'
    ],
  },
  response: { '~standard': type({ 'photoset?': type(PhotoSchema).array() })['~standard'] },
})

export const getRestMethodFlickrTestEchoHandler = defineHandler({
  query: { '~standard': type({ api_key: 'string', 'echo?': 'string' })['~standard'] },
  response: { '~standard': type({ 'echo?': type({ '_content?': 'string' }) })['~standard'] },
})

export const postUploadHandler = defineHandler({
  form: {
    '~standard': type({
      api_key: 'string',
      'content_type?': "'1' | '2' | '3'",
      'description?': 'string',
      'hidden?': "'1' | '2'",
      'is_family?': "'0' | '1'",
      'is_friend?': "'0' | '1'",
      'is_public?': "'0' | '1'",
      photo: 'File',
      'safety_level?': "'1' | '2' | '3'",
      'tags?': 'string',
      'title?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})
