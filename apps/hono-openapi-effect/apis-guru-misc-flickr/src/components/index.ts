import { Schema } from 'effect'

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
}).annotate({ identifier: 'Album' })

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
}).annotate({ identifier: 'ContextPhoto' })

export type ContextPhoto = Schema.Schema.Type<typeof ContextPhotoSchema>

export const ContextPhotosSchema = Schema.Struct({
  photos: Schema.optionalKey(Schema.Array(ContextPhotoSchema)),
}).annotate({ identifier: 'ContextPhotos' })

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
}).annotate({ identifier: 'Cover' })

export type Cover = Schema.Schema.Type<typeof CoverSchema>

export const PhotoURLsSchema = Schema.Struct({
  h: Schema.optionalKey(Schema.String),
  l: Schema.optionalKey(Schema.String),
  s: Schema.optionalKey(Schema.String),
  t: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'PhotoURLs' })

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
}).annotate({ identifier: 'Group' })

export type Group = Schema.Schema.Type<typeof GroupSchema>

export const NoteSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Note' })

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
}).annotate({ identifier: 'Owner' })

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
}).annotate({ identifier: 'Person' })

export type Person = Schema.Schema.Type<typeof PersonSchema>

export const TagSchema = Schema.Struct({
  _content: Schema.optionalKey(Schema.String),
  author: Schema.optionalKey(Schema.String),
  authorname: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  machine_tag: Schema.optionalKey(Schema.Boolean),
  raw: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Tag' })

export type Tag = Schema.Schema.Type<typeof TagSchema>

export const URLSchema = Schema.Struct({
  _content: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'URL' })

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
}).annotate({ identifier: 'Photo' })

export type Photo = Schema.Schema.Type<typeof PhotoSchema>

export const SizeSchema = Schema.Struct({
  height: Schema.optionalKey(Schema.Number),
  label: Schema.optionalKey(Schema.String),
  media: Schema.optionalKey(Schema.String),
  source: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String),
  width: Schema.optionalKey(Schema.Number),
}).annotate({ identifier: 'Size' })

export type Size = Schema.Schema.Type<typeof SizeSchema>

export const StatSchema = Schema.String.annotate({ identifier: 'Stat' })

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
}).annotate({ identifier: 'Topic' })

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
}).annotate({ identifier: 'TopicReply' })

export type TopicReply = Schema.Schema.Type<typeof TopicReplySchema>
