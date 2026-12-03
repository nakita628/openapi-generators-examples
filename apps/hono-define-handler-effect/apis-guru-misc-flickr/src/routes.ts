import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const AlbumSchema = Schema.Struct({
  can_comment: Schema.optionalKey(Schema.Boolean),
  count_comments: Schema.optionalKey(Schema.Number),
  count_views: Schema.optionalKey(Schema.Number),
  date_create: Schema.optionalKey(Schema.Number),
  date_update: Schema.optionalKey(Schema.Number),
  description: Schema.optionalKey(Schema.String),
  farm: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  photos: Schema.optionalKey(Schema.Number),
  primary: Schema.optionalKey(Schema.String),
  secret: Schema.optionalKey(Schema.String),
  server: Schema.optionalKey(Schema.String),
  title: Schema.optionalKey(Schema.String),
  videos: Schema.optionalKey(Schema.Number),
})

export type Album = Schema.Schema.Type<typeof AlbumSchema>

export const ContextPhotoSchema = Schema.Struct({
  farm: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  is_faved: Schema.optionalKey(Schema.Boolean),
  license: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  media: Schema.optionalKey(Schema.String),
  owner: Schema.optionalKey(Schema.String),
  safe: Schema.optionalKey(Schema.Boolean),
  secret: Schema.optionalKey(Schema.String),
  server: Schema.optionalKey(Schema.String),
  thumb: Schema.optionalKey(Schema.String),
  title: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String),
})

export type ContextPhoto = Schema.Schema.Type<typeof ContextPhotoSchema>

export const ContextPhotosSchema = Schema.Struct({
  photos: Schema.optionalKey(Schema.Array(ContextPhotoSchema)),
})

export type ContextPhotos = Schema.Schema.Type<typeof ContextPhotosSchema>

export const CoverSchema = Schema.Struct({
  farm: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  isfamily: Schema.optionalKey(Schema.Boolean),
  isfriend: Schema.optionalKey(Schema.Boolean),
  ispublic: Schema.optionalKey(Schema.Boolean),
  owner: Schema.optionalKey(Schema.String),
  secret: Schema.optionalKey(Schema.String),
  server: Schema.optionalKey(Schema.String),
  title: Schema.optionalKey(Schema.String),
  y: Schema.optionalKey(Schema.String),
})

export type Cover = Schema.Schema.Type<typeof CoverSchema>

export const PhotoURLsSchema = Schema.Struct({
  h: Schema.optionalKey(Schema.String),
  l: Schema.optionalKey(Schema.String),
  s: Schema.optionalKey(Schema.String),
  t: Schema.optionalKey(Schema.String),
})

export type PhotoURLs = Schema.Schema.Type<typeof PhotoURLsSchema>

export const GroupSchema = Schema.Struct({
  blast: Schema.optionalKey(
    Schema.Struct({
      _content: Schema.optionalKey(Schema.String),
      date_blast_added: Schema.optionalKey(Schema.String),
      user_id: Schema.optionalKey(Schema.String),
    }),
  ),
  cover: Schema.optionalKey(CoverSchema),
  coverphoto_farm: Schema.optionalKey(Schema.String),
  coverphoto_server: Schema.optionalKey(Schema.String),
  coverphoto_url: Schema.optionalKey(PhotoURLsSchema),
  description: Schema.optionalKey(Schema.Struct({ _content: Schema.optionalKey(Schema.String) })),
  iconfarm: Schema.optionalKey(Schema.String),
  iconserver: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  is_admin: Schema.optionalKey(Schema.Boolean),
  is_member: Schema.optionalKey(Schema.Boolean),
  is_moderator: Schema.optionalKey(Schema.Boolean),
  ispoolmoderated: Schema.optionalKey(Schema.Boolean),
  lang: Schema.optionalKey(Schema.String),
  members: Schema.optionalKey(Schema.Struct({ _content: Schema.optionalKey(Schema.String) })),
  name: Schema.optionalKey(Schema.Struct({ _content: Schema.optionalKey(Schema.String) })),
  path_alias: Schema.optionalKey(Schema.String),
  pool_count: Schema.optionalKey(Schema.Struct({ _content: Schema.optionalKey(Schema.String) })),
  pool_rows: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  privacy: Schema.optionalKey(Schema.Struct({ _content: Schema.optionalKey(Schema.String) })),
  restrictions: Schema.optionalKey(
    Schema.Struct({
      art_ok: Schema.optionalKey(Schema.Boolean),
      has_geo: Schema.optionalKey(Schema.Boolean),
      images_ok: Schema.optionalKey(Schema.Boolean),
      moderate_ok: Schema.optionalKey(Schema.Boolean),
      photos_ok: Schema.optionalKey(Schema.Boolean),
      restricted_ok: Schema.optionalKey(Schema.Boolean),
      safe_ok: Schema.optionalKey(Schema.Boolean),
      screens_ok: Schema.optionalKey(Schema.Boolean),
      videos_ok: Schema.optionalKey(Schema.Boolean),
    }),
  ),
  roles: Schema.optionalKey(
    Schema.Struct({
      admin: Schema.optionalKey(Schema.String),
      member: Schema.optionalKey(Schema.String),
      moderator: Schema.optionalKey(Schema.String),
    }),
  ),
  rules: Schema.optionalKey(Schema.Struct({ _content: Schema.optionalKey(Schema.String) })),
  throttle: Schema.optionalKey(
    Schema.Struct({
      count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      mode: Schema.optionalKey(Schema.String),
      remaining: Schema.optionalKey(Schema.String),
    }),
  ),
  topic_count: Schema.optionalKey(Schema.Struct({ _content: Schema.optionalKey(Schema.String) })),
})

export type Group = Schema.Schema.Type<typeof GroupSchema>

export const NoteSchema = Schema.Struct({ description: Schema.optionalKey(Schema.String) })

export type Note = Schema.Schema.Type<typeof NoteSchema>

export const OwnerSchema = Schema.Struct({
  iconfarm: Schema.optionalKey(Schema.String),
  iconserver: Schema.optionalKey(Schema.String),
  is_ad_free: Schema.optionalKey(Schema.Boolean),
  ispro: Schema.optionalKey(Schema.Boolean),
  location: Schema.optionalKey(Schema.String),
  noindexfollow: Schema.optionalKey(Schema.Boolean),
  nsid: Schema.optionalKey(Schema.String),
  path_alias: Schema.optionalKey(Schema.String),
  realname: Schema.optionalKey(Schema.String),
  username: Schema.optionalKey(Schema.String),
})

export type Owner = Schema.Schema.Type<typeof OwnerSchema>

export const PersonSchema = Schema.Struct({
  can_buy_pro: Schema.optionalKey(Schema.Boolean),
  cover: Schema.optionalKey(CoverSchema),
  coverphoto: Schema.optionalKey(PhotoURLsSchema),
  coverphoto_farm: Schema.optionalKey(Schema.String),
  coverphoto_server: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.Struct({ _content: Schema.optionalKey(Schema.String) })),
  disable_keyboard_shortcuts: Schema.optionalKey(
    Schema.Struct({ _content: Schema.optionalKey(Schema.String) }),
  ),
  expire: Schema.optionalKey(Schema.Boolean),
  has_stats: Schema.optionalKey(Schema.Boolean),
  iconfarm: Schema.optionalKey(Schema.String),
  iconserver: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  is_ad_free: Schema.optionalKey(Schema.Boolean),
  ispro: Schema.optionalKey(Schema.Boolean),
  location: Schema.optionalKey(Schema.Struct({ _content: Schema.optionalKey(Schema.String) })),
  mbox_sha1sum: Schema.optionalKey(Schema.Struct({ _content: Schema.optionalKey(Schema.String) })),
  mobileurl: Schema.optionalKey(Schema.Struct({ _content: Schema.optionalKey(Schema.String) })),
  nsid: Schema.optionalKey(Schema.String),
  path_alias: Schema.optionalKey(Schema.String),
  photos: Schema.optionalKey(
    Schema.Struct({
      count: Schema.optionalKey(Schema.Struct({ _content: Schema.optionalKey(Schema.String) })),
      firstdate: Schema.optionalKey(Schema.Struct({ _content: Schema.optionalKey(Schema.String) })),
      firstdatetaken: Schema.optionalKey(
        Schema.Struct({ _content: Schema.optionalKey(Schema.String) }),
      ),
      views: Schema.optionalKey(Schema.Struct({ _content: Schema.optionalKey(Schema.String) })),
    }),
  ),
  photosurl: Schema.optionalKey(Schema.Struct({ _content: Schema.optionalKey(Schema.String) })),
  profileurl: Schema.optionalKey(Schema.Struct({ _content: Schema.optionalKey(Schema.String) })),
  realname: Schema.optionalKey(Schema.Struct({ _content: Schema.optionalKey(Schema.String) })),
  timezone: Schema.optionalKey(
    Schema.Struct({
      label: Schema.optionalKey(Schema.String),
      offset: Schema.optionalKey(Schema.String),
      timezone_id: Schema.optionalKey(Schema.String),
    }),
  ),
  unread_messages: Schema.optionalKey(
    Schema.Struct({ _content: Schema.optionalKey(Schema.String) }),
  ),
  user_secret: Schema.optionalKey(Schema.String),
  username: Schema.optionalKey(Schema.Struct({ _content: Schema.optionalKey(Schema.String) })),
  yintl: Schema.optionalKey(Schema.String),
})

export type Person = Schema.Schema.Type<typeof PersonSchema>

export const TagSchema = Schema.Struct({
  _content: Schema.optionalKey(Schema.String),
  author: Schema.optionalKey(Schema.String),
  authorname: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  machine_tag: Schema.optionalKey(Schema.Boolean),
  raw: Schema.optionalKey(Schema.String),
})

export type Tag = Schema.Schema.Type<typeof TagSchema>

export const URLSchema = Schema.Struct({
  _content: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
})

export type URL = Schema.Schema.Type<typeof URLSchema>

export const PhotoSchema = Schema.Struct({
  comments: Schema.optionalKey(Schema.Struct({ _content: Schema.optionalKey(Schema.String) })),
  dates: Schema.optionalKey(
    Schema.Struct({
      lastupdate: Schema.optionalKey(Schema.String),
      posted: Schema.optionalKey(Schema.String),
      taken: Schema.optionalKey(Schema.String),
      takengranularity: Schema.optionalKey(Schema.String),
      takenunknown: Schema.optionalKey(Schema.Boolean),
    }),
  ),
  dateuploaded: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.Struct({ _content: Schema.optionalKey(Schema.String) })),
  editability: Schema.optionalKey(
    Schema.Struct({
      canaddmeta: Schema.optionalKey(Schema.Boolean),
      cancomment: Schema.optionalKey(Schema.Boolean),
    }),
  ),
  farm: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  isfavorite: Schema.optionalKey(Schema.Boolean),
  license: Schema.optionalKey(Schema.String),
  media: Schema.optionalKey(Schema.String),
  notes: Schema.optionalKey(Schema.Struct({ note: Schema.optionalKey(Schema.Array(NoteSchema)) })),
  originalsecret: Schema.optionalKey(Schema.String),
  owner: Schema.optionalKey(OwnerSchema),
  people: Schema.optionalKey(Schema.Struct({ haspeople: Schema.optionalKey(Schema.Boolean) })),
  permissions: Schema.optionalKey(
    Schema.Struct({
      permaddmeta: Schema.optionalKey(Schema.String),
      permcomment: Schema.optionalKey(Schema.String),
    }),
  ),
  publiceditability: Schema.optionalKey(
    Schema.Struct({
      canaddmeta: Schema.optionalKey(Schema.Boolean),
      cancomment: Schema.optionalKey(Schema.Boolean),
    }),
  ),
  rotation: Schema.optionalKey(Schema.String),
  safe: Schema.optionalKey(Schema.Boolean),
  safety_level: Schema.optionalKey(Schema.String),
  secret: Schema.optionalKey(Schema.String),
  server: Schema.optionalKey(Schema.String),
  tags: Schema.optionalKey(Schema.Struct({ tag: Schema.optionalKey(Schema.Array(TagSchema)) })),
  title: Schema.optionalKey(Schema.Struct({ _content: Schema.optionalKey(Schema.String) })),
  urls: Schema.optionalKey(Schema.Struct({ url: Schema.optionalKey(Schema.Array(URLSchema)) })),
  usage: Schema.optionalKey(
    Schema.Struct({
      canblog: Schema.optionalKey(Schema.Boolean),
      candownload: Schema.optionalKey(Schema.Boolean),
      canprint: Schema.optionalKey(Schema.Boolean),
      canshare: Schema.optionalKey(Schema.Boolean),
    }),
  ),
  views: Schema.optionalKey(Schema.String),
  visibility: Schema.optionalKey(
    Schema.Struct({
      isfamily: Schema.optionalKey(Schema.Boolean),
      isfriend: Schema.optionalKey(Schema.Boolean),
      ispublic: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export type Photo = Schema.Schema.Type<typeof PhotoSchema>

export const SizeSchema = Schema.Struct({
  height: Schema.optionalKey(Schema.Number),
  label: Schema.optionalKey(Schema.String),
  media: Schema.optionalKey(Schema.String),
  source: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String),
  width: Schema.optionalKey(Schema.Number),
})

export type Size = Schema.Schema.Type<typeof SizeSchema>

export const StatSchema = Schema.String

export type Stat = Schema.Schema.Type<typeof StatSchema>

export const TopicSchema = Schema.Struct({
  author: Schema.optionalKey(Schema.String),
  author_is_deleted: Schema.optionalKey(Schema.Boolean),
  author_path_alias: Schema.optionalKey(Schema.String),
  authorname: Schema.optionalKey(Schema.String),
  can_delete: Schema.optionalKey(Schema.Boolean),
  can_edit: Schema.optionalKey(Schema.Boolean),
  can_reply: Schema.optionalKey(Schema.Boolean),
  count_replies: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  datecreate: Schema.optionalKey(Schema.String),
  datelastpost: Schema.optionalKey(Schema.String),
  iconfarm: Schema.optionalKey(Schema.String),
  iconserver: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  is_locked: Schema.optionalKey(Schema.Boolean),
  is_pro: Schema.optionalKey(Schema.Boolean),
  is_sticky: Schema.optionalKey(Schema.Boolean),
  last_reply: Schema.optionalKey(Schema.String),
  lastedit: Schema.optionalKey(Schema.String),
  message: Schema.optionalKey(Schema.Struct({ _content: Schema.optionalKey(Schema.String) })),
  role: Schema.optionalKey(Schema.String),
  subject: Schema.optionalKey(Schema.String),
})

export type Topic = Schema.Schema.Type<typeof TopicSchema>

export const TopicReplySchema = Schema.Struct({
  author: Schema.optionalKey(Schema.String),
  author_is_deleted: Schema.optionalKey(Schema.Boolean),
  author_path_alias: Schema.optionalKey(Schema.String),
  authorname: Schema.optionalKey(Schema.String),
  can_delete: Schema.optionalKey(Schema.Boolean),
  can_edit: Schema.optionalKey(Schema.Boolean),
  datecreate: Schema.optionalKey(Schema.String),
  iconfarm: Schema.optionalKey(Schema.String),
  iconserver: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  is_pro: Schema.optionalKey(Schema.Boolean),
  lastedit: Schema.optionalKey(Schema.String),
  message: Schema.optionalKey(Schema.Struct({ _content: Schema.optionalKey(Schema.String) })),
})

export type TopicReply = Schema.Schema.Type<typeof TopicReplySchema>

export const getOauthAccessTokenHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      oauth_consumer_key: Schema.String,
      oauth_nonce: Schema.String,
      oauth_timestamp: Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
      oauth_signature_method: Schema.String,
      oauth_version: Schema.String,
      oauth_signature: Schema.String,
      oauth_verifier: Schema.String,
      oauth_token: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getOauthRequestTokenHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      oauth_consumer_key: Schema.String,
      oauth_nonce: Schema.String,
      oauth_timestamp: Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
      oauth_signature_method: Schema.String,
      oauth_version: Schema.String,
      oauth_signature: Schema.String,
      oauth_callback: Schema.String.check(Schema.isPattern(/^http.*$/)),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getRestMethodFlickrFavoritesGetContextHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      api_key: Schema.String,
      photo_id: Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
      user_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.optionalKey(Schema.Struct({ _content: Schema.optionalKey(Schema.String) })),
      nextphoto: Schema.optionalKey(ContextPhotoSchema),
      prevphoto: Schema.optionalKey(ContextPhotoSchema),
      stat: Schema.optionalKey(StatSchema),
    }),
  ),
})

export const getRestMethodFlickrFavoritesGetListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      api_key: Schema.String,
      user_id: Schema.String,
      min_fave_date: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      max_fave_date: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(Schema.Number),
      pages: Schema.optionalKey(Schema.Number),
      perpage: Schema.optionalKey(Schema.Number),
      photos: Schema.optionalKey(Schema.Array(PhotoSchema)),
      total: Schema.optionalKey(Schema.Number),
    }),
  ),
})

export const getRestMethodFlickrGalleriesGetPhotosHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ api_key: Schema.String, gallery_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ photos: Schema.optionalKey(Schema.Array(PhotoSchema)) }),
  ),
})

export const getRestMethodFlickrGroupsDiscussRepliesGetInfoHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      api_key: Schema.String,
      group_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/)),
      ),
      topic_id: Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
      reply_id: Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      reply: Schema.optionalKey(TopicReplySchema),
      stat: Schema.optionalKey(StatSchema),
    }),
  ),
})

export const getRestMethodFlickrGroupsDiscussTopicsGetInfoHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      api_key: Schema.String,
      group_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/)),
      ),
      topic_id: Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ stat: Schema.optionalKey(StatSchema), topic: Schema.optionalKey(TopicSchema) }),
  ),
})

export const getRestMethodFlickrGroupsDiscussTopicsGetListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      api_key: Schema.String,
      group_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/)),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      iconfarm: Schema.optionalKey(Schema.Number),
      iconserver: Schema.optionalKey(Schema.Number),
      ispoolmoderated: Schema.optionalKey(Schema.Boolean),
      lang: Schema.optionalKey(Schema.String),
      members: Schema.optionalKey(Schema.Number),
      name: Schema.optionalKey(Schema.String),
      page: Schema.optionalKey(Schema.Number),
      pages: Schema.optionalKey(Schema.Number),
      per_page: Schema.optionalKey(Schema.Number),
      privacy: Schema.optionalKey(Schema.Number),
      topics: Schema.optionalKey(Schema.Array(TopicSchema)),
      total: Schema.optionalKey(Schema.Number),
    }),
  ),
})

export const getRestMethodFlickrGroupsGetInfoHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      api_key: Schema.String,
      group_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/)),
      ),
      group_path_alias: Schema.optionalKey(Schema.String),
      lang: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ group: Schema.optionalKey(GroupSchema), stat: Schema.optionalKey(StatSchema) }),
  ),
})

export const getRestMethodFlickrGroupsPoolsGetContextHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      api_key: Schema.String,
      photo_id: Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
      group_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.optionalKey(Schema.Struct({ _content: Schema.optionalKey(Schema.String) })),
      nextphoto: Schema.optionalKey(ContextPhotoSchema),
      prevphoto: Schema.optionalKey(ContextPhotoSchema),
      stat: Schema.optionalKey(StatSchema),
    }),
  ),
})

export const getRestMethodFlickrGroupsPoolsGetPhotosHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      api_key: Schema.String,
      group_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ photos: Schema.optionalKey(Schema.Array(PhotoSchema)) }),
  ),
})

export const getRestMethodFlickrPeopleGetInfoHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      api_key: Schema.String,
      user_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      person: Schema.optionalKey(PersonSchema),
      stat: Schema.optionalKey(StatSchema),
    }),
  ),
})

export const getRestMethodFlickrPeopleGetPhotosHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      api_key: Schema.String,
      user_id: Schema.String,
      safe_search: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      min_upload_date: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      max_upload_date: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      min_taken_date: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      max_taken_date: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      content_type: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      privacy_filter: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(Schema.Number),
      pages: Schema.optionalKey(Schema.Number),
      perpage: Schema.optionalKey(Schema.Number),
      photos: Schema.optionalKey(Schema.Array(PhotoSchema)),
      total: Schema.optionalKey(Schema.Number),
    }),
  ),
})

export const getRestMethodFlickrPhotolistGetContextHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      api_key: Schema.String,
      photo_id: Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
      photolist_id: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.optionalKey(Schema.Struct({ _content: Schema.optionalKey(Schema.String) })),
      nextphoto: Schema.optionalKey(ContextPhotoSchema),
      prevphoto: Schema.optionalKey(ContextPhotoSchema),
      stat: Schema.optionalKey(StatSchema),
    }),
  ),
})

export const getRestMethodFlickrPhotosGetContextHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      api_key: Schema.String,
      photo_id: Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.optionalKey(Schema.Struct({ _content: Schema.optionalKey(Schema.String) })),
      nextphoto: Schema.optionalKey(ContextPhotoSchema),
      prevphoto: Schema.optionalKey(ContextPhotoSchema),
      stat: Schema.optionalKey(StatSchema),
    }),
  ),
})

export const getRestMethodFlickrPhotosGetExifHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      api_key: Schema.String,
      photo_id: Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
      secret: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      photo: Schema.optionalKey(
        Schema.Struct({
          camera: Schema.optionalKey(Schema.String),
          exif: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                label: Schema.optionalKey(Schema.String),
                raw: Schema.optionalKey(
                  Schema.Struct({ _content: Schema.optionalKey(Schema.String) }),
                ),
                tag: Schema.optionalKey(Schema.String),
                tagspace: Schema.optionalKey(Schema.String),
                tagspaceid: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          farm: Schema.optionalKey(Schema.String),
          id: Schema.optionalKey(Schema.String),
          secret: Schema.optionalKey(Schema.String),
          server: Schema.optionalKey(Schema.String),
        }),
      ),
      stat: Schema.optionalKey(StatSchema),
    }),
  ),
})

export const getRestMethodFlickrPhotosGetInfoHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      api_key: Schema.String,
      photo_id: Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ photo: Schema.optionalKey(PhotoSchema), stat: Schema.optionalKey(StatSchema) }),
  ),
})

export const getRestMethodFlickrPhotosGetSizesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      api_key: Schema.String,
      photo_id: Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      sizes: Schema.optionalKey(
        Schema.Struct({
          canblog: Schema.optionalKey(Schema.Number),
          candownload: Schema.optionalKey(Schema.Number),
          canprint: Schema.optionalKey(Schema.Number),
          sizes: Schema.optionalKey(Schema.Array(SizeSchema)),
        }),
      ),
      stat: Schema.optionalKey(StatSchema),
    }),
  ),
})

export const getRestMethodFlickrPhotosLicensesGetInfoHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ api_key: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      licenses: Schema.optionalKey(
        Schema.Struct({
          license: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                name: Schema.optionalKey(Schema.String),
                url: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
        }),
      ),
      stat: Schema.optionalKey(StatSchema),
    }),
  ),
})

export const getRestMethodFlickrPhotosSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      api_key: Schema.String,
      text: Schema.optionalKey(Schema.String),
      tags: Schema.optionalKey(Schema.String),
      user_id: Schema.optionalKey(Schema.String),
      min_upload_date: Schema.optionalKey(Schema.String),
      max_upload_date: Schema.optionalKey(Schema.String),
      min_taken_date: Schema.optionalKey(Schema.String),
      max_taken_date: Schema.optionalKey(Schema.String),
      license: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.String),
      privacy_filter: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      bbox: Schema.optionalKey(Schema.String),
      accuracy: Schema.optionalKey(Schema.String),
      safe_search: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      content_type: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      machine_tags: Schema.optionalKey(Schema.String),
      machine_tag_mode: Schema.optionalKey(Schema.String),
      group_id: Schema.optionalKey(Schema.String),
      contacts: Schema.optionalKey(Schema.String),
      woe_id: Schema.optionalKey(Schema.String),
      place_id: Schema.optionalKey(Schema.String),
      media: Schema.optionalKey(Schema.String),
      has_geo: Schema.optionalKey(Schema.String),
      geo_context: Schema.optionalKey(Schema.String),
      lat: Schema.optionalKey(Schema.String),
      lon: Schema.optionalKey(Schema.String),
      radius: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      radius_units: Schema.optionalKey(Schema.String),
      is_commons: Schema.optionalKey(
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
      in_gallery: Schema.optionalKey(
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
      is_getty: Schema.optionalKey(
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
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(Schema.Number),
      pages: Schema.optionalKey(Schema.Number),
      perpage: Schema.optionalKey(Schema.Number),
      photos: Schema.optionalKey(Schema.Array(PhotoSchema)),
      total: Schema.optionalKey(Schema.Number),
    }),
  ),
})

export const getRestMethodFlickrPhotosetsGetContextHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      api_key: Schema.String,
      photo_id: Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
      photoset_id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[0-9]+$/))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.optionalKey(Schema.Struct({ _content: Schema.optionalKey(Schema.String) })),
      nextphoto: Schema.optionalKey(ContextPhotoSchema),
      prevphoto: Schema.optionalKey(ContextPhotoSchema),
      stat: Schema.optionalKey(StatSchema),
    }),
  ),
})

export const getRestMethodFlickrPhotosetsGetListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      api_key: Schema.String,
      user_id: Schema.String,
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(Schema.Number),
      pages: Schema.optionalKey(Schema.Number),
      perpage: Schema.optionalKey(Schema.Number),
      photosets: Schema.optionalKey(Schema.Array(AlbumSchema)),
      total: Schema.optionalKey(Schema.Number),
    }),
  ),
})

export const getRestMethodFlickrPhotosetsGetPhotosHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      api_key: Schema.String,
      photoset_id: Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ photoset: Schema.optionalKey(Schema.Array(PhotoSchema)) }),
  ),
})

export const getRestMethodFlickrTestEchoHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ api_key: Schema.String, echo: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      echo: Schema.optionalKey(Schema.Struct({ _content: Schema.optionalKey(Schema.String) })),
    }),
  ),
})

export const postUploadHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      api_key: Schema.String,
      content_type: Schema.optionalKey(Schema.Literals(['1', '2', '3'])),
      description: Schema.optionalKey(Schema.String),
      hidden: Schema.optionalKey(Schema.Literals(['1', '2'])),
      is_family: Schema.optionalKey(Schema.Literals(['0', '1'])),
      is_friend: Schema.optionalKey(Schema.Literals(['0', '1'])),
      is_public: Schema.optionalKey(Schema.Literals(['0', '1'])),
      photo: Schema.instanceOf(File),
      safety_level: Schema.optionalKey(Schema.Literals(['1', '2', '3'])),
      tags: Schema.optionalKey(Schema.String),
      title: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})
