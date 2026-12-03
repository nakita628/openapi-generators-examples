import { t } from 'elysia'

export const AlbumSchema = t.Object({
  can_comment: t.Optional(t.Boolean()),
  count_comments: t.Optional(t.Number()),
  count_views: t.Optional(t.Number()),
  date_create: t.Optional(t.Number()),
  date_update: t.Optional(t.Number()),
  description: t.Optional(t.String()),
  farm: t.Optional(t.String()),
  id: t.Optional(t.String()),
  photos: t.Optional(t.Number()),
  primary: t.Optional(t.String()),
  secret: t.Optional(t.String()),
  server: t.Optional(t.String()),
  title: t.Optional(t.String()),
  videos: t.Optional(t.Number()),
})

export const ContextPhotoSchema = t.Object({
  farm: t.Optional(t.String()),
  id: t.Optional(t.String()),
  is_faved: t.Optional(t.Boolean()),
  license: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  media: t.Optional(t.String()),
  owner: t.Optional(t.String()),
  safe: t.Optional(t.Boolean()),
  secret: t.Optional(t.String()),
  server: t.Optional(t.String()),
  thumb: t.Optional(t.String()),
  title: t.Optional(t.String()),
  url: t.Optional(t.String()),
})

export const ContextPhotosSchema = t.Object({ photos: t.Optional(t.Array(ContextPhotoSchema)) })

export const CoverSchema = t.Object({
  farm: t.Optional(t.String()),
  id: t.Optional(t.String()),
  isfamily: t.Optional(t.Boolean()),
  isfriend: t.Optional(t.Boolean()),
  ispublic: t.Optional(t.Boolean()),
  owner: t.Optional(t.String()),
  secret: t.Optional(t.String()),
  server: t.Optional(t.String()),
  title: t.Optional(t.String()),
  y: t.Optional(t.String()),
})

export const PhotoURLsSchema = t.Object({
  h: t.Optional(t.String()),
  l: t.Optional(t.String()),
  s: t.Optional(t.String()),
  t: t.Optional(t.String()),
})

export const GroupSchema = t.Object({
  blast: t.Optional(
    t.Object({
      _content: t.Optional(t.String()),
      date_blast_added: t.Optional(t.String()),
      user_id: t.Optional(t.String()),
    }),
  ),
  cover: t.Optional(CoverSchema),
  coverphoto_farm: t.Optional(t.String()),
  coverphoto_server: t.Optional(t.String()),
  coverphoto_url: t.Optional(PhotoURLsSchema),
  description: t.Optional(t.Object({ _content: t.Optional(t.String()) })),
  iconfarm: t.Optional(t.String()),
  iconserver: t.Optional(t.String()),
  id: t.Optional(t.String()),
  is_admin: t.Optional(t.Boolean()),
  is_member: t.Optional(t.Boolean()),
  is_moderator: t.Optional(t.Boolean()),
  ispoolmoderated: t.Optional(t.Boolean()),
  lang: t.Optional(t.String()),
  members: t.Optional(t.Object({ _content: t.Optional(t.String()) })),
  name: t.Optional(t.Object({ _content: t.Optional(t.String()) })),
  path_alias: t.Optional(t.String()),
  pool_count: t.Optional(t.Object({ _content: t.Optional(t.String()) })),
  pool_rows: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  privacy: t.Optional(t.Object({ _content: t.Optional(t.String()) })),
  restrictions: t.Optional(
    t.Object({
      art_ok: t.Optional(t.Boolean()),
      has_geo: t.Optional(t.Boolean()),
      images_ok: t.Optional(t.Boolean()),
      moderate_ok: t.Optional(t.Boolean()),
      photos_ok: t.Optional(t.Boolean()),
      restricted_ok: t.Optional(t.Boolean()),
      safe_ok: t.Optional(t.Boolean()),
      screens_ok: t.Optional(t.Boolean()),
      videos_ok: t.Optional(t.Boolean()),
    }),
  ),
  roles: t.Optional(
    t.Object({
      admin: t.Optional(t.String()),
      member: t.Optional(t.String()),
      moderator: t.Optional(t.String()),
    }),
  ),
  rules: t.Optional(t.Object({ _content: t.Optional(t.String()) })),
  throttle: t.Optional(
    t.Object({
      count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      mode: t.Optional(t.String()),
      remaining: t.Optional(t.String()),
    }),
  ),
  topic_count: t.Optional(t.Object({ _content: t.Optional(t.String()) })),
})

export const NoteSchema = t.Object({ description: t.Optional(t.String()) })

export const OwnerSchema = t.Object({
  iconfarm: t.Optional(t.String()),
  iconserver: t.Optional(t.String()),
  is_ad_free: t.Optional(t.Boolean()),
  ispro: t.Optional(t.Boolean()),
  location: t.Optional(t.String()),
  noindexfollow: t.Optional(t.Boolean()),
  nsid: t.Optional(t.String()),
  path_alias: t.Optional(t.String()),
  realname: t.Optional(t.String()),
  username: t.Optional(t.String()),
})

export const PersonSchema = t.Object({
  can_buy_pro: t.Optional(t.Boolean()),
  cover: t.Optional(CoverSchema),
  coverphoto: t.Optional(PhotoURLsSchema),
  coverphoto_farm: t.Optional(t.String()),
  coverphoto_server: t.Optional(t.String()),
  description: t.Optional(t.Object({ _content: t.Optional(t.String()) })),
  disable_keyboard_shortcuts: t.Optional(t.Object({ _content: t.Optional(t.String()) })),
  expire: t.Optional(t.Boolean()),
  has_stats: t.Optional(t.Boolean()),
  iconfarm: t.Optional(t.String()),
  iconserver: t.Optional(t.String()),
  id: t.Optional(t.String()),
  is_ad_free: t.Optional(t.Boolean()),
  ispro: t.Optional(t.Boolean()),
  location: t.Optional(t.Object({ _content: t.Optional(t.String()) })),
  mbox_sha1sum: t.Optional(t.Object({ _content: t.Optional(t.String()) })),
  mobileurl: t.Optional(t.Object({ _content: t.Optional(t.String()) })),
  nsid: t.Optional(t.String()),
  path_alias: t.Optional(t.String()),
  photos: t.Optional(
    t.Object({
      count: t.Optional(t.Object({ _content: t.Optional(t.String()) })),
      firstdate: t.Optional(t.Object({ _content: t.Optional(t.String()) })),
      firstdatetaken: t.Optional(t.Object({ _content: t.Optional(t.String()) })),
      views: t.Optional(t.Object({ _content: t.Optional(t.String()) })),
    }),
  ),
  photosurl: t.Optional(t.Object({ _content: t.Optional(t.String()) })),
  profileurl: t.Optional(t.Object({ _content: t.Optional(t.String()) })),
  realname: t.Optional(t.Object({ _content: t.Optional(t.String()) })),
  timezone: t.Optional(
    t.Object({
      label: t.Optional(t.String()),
      offset: t.Optional(t.String()),
      timezone_id: t.Optional(t.String()),
    }),
  ),
  unread_messages: t.Optional(t.Object({ _content: t.Optional(t.String()) })),
  user_secret: t.Optional(t.String()),
  username: t.Optional(t.Object({ _content: t.Optional(t.String()) })),
  yintl: t.Optional(t.String()),
})

export const TagSchema = t.Object({
  _content: t.Optional(t.String()),
  author: t.Optional(t.String()),
  authorname: t.Optional(t.String()),
  id: t.Optional(t.String()),
  machine_tag: t.Optional(t.Boolean()),
  raw: t.Optional(t.String()),
})

export const URLSchema = t.Object({
  _content: t.Optional(t.String()),
  type: t.Optional(t.String()),
})

export const PhotoSchema = t.Object({
  comments: t.Optional(t.Object({ _content: t.Optional(t.String()) })),
  dates: t.Optional(
    t.Object({
      lastupdate: t.Optional(t.String()),
      posted: t.Optional(t.String()),
      taken: t.Optional(t.String()),
      takengranularity: t.Optional(t.String()),
      takenunknown: t.Optional(t.Boolean()),
    }),
  ),
  dateuploaded: t.Optional(t.String()),
  description: t.Optional(t.Object({ _content: t.Optional(t.String()) })),
  editability: t.Optional(
    t.Object({ canaddmeta: t.Optional(t.Boolean()), cancomment: t.Optional(t.Boolean()) }),
  ),
  farm: t.Optional(t.String()),
  id: t.Optional(t.String()),
  isfavorite: t.Optional(t.Boolean()),
  license: t.Optional(t.String()),
  media: t.Optional(t.String()),
  notes: t.Optional(t.Object({ note: t.Optional(t.Array(NoteSchema)) })),
  originalsecret: t.Optional(t.String()),
  owner: t.Optional(OwnerSchema),
  people: t.Optional(t.Object({ haspeople: t.Optional(t.Boolean()) })),
  permissions: t.Optional(
    t.Object({ permaddmeta: t.Optional(t.String()), permcomment: t.Optional(t.String()) }),
  ),
  publiceditability: t.Optional(
    t.Object({ canaddmeta: t.Optional(t.Boolean()), cancomment: t.Optional(t.Boolean()) }),
  ),
  rotation: t.Optional(t.String()),
  safe: t.Optional(t.Boolean()),
  safety_level: t.Optional(t.String()),
  secret: t.Optional(t.String()),
  server: t.Optional(t.String()),
  tags: t.Optional(t.Object({ tag: t.Optional(t.Array(TagSchema)) })),
  title: t.Optional(t.Object({ _content: t.Optional(t.String()) })),
  urls: t.Optional(t.Object({ url: t.Optional(t.Array(URLSchema)) })),
  usage: t.Optional(
    t.Object({
      canblog: t.Optional(t.Boolean()),
      candownload: t.Optional(t.Boolean()),
      canprint: t.Optional(t.Boolean()),
      canshare: t.Optional(t.Boolean()),
    }),
  ),
  views: t.Optional(t.String()),
  visibility: t.Optional(
    t.Object({
      isfamily: t.Optional(t.Boolean()),
      isfriend: t.Optional(t.Boolean()),
      ispublic: t.Optional(t.Boolean()),
    }),
  ),
})

export const SizeSchema = t.Object({
  height: t.Optional(t.Number()),
  label: t.Optional(t.String()),
  media: t.Optional(t.String()),
  source: t.Optional(t.String()),
  url: t.Optional(t.String()),
  width: t.Optional(t.Number()),
})

export const StatSchema = t.String()

export const TopicSchema = t.Object({
  author: t.Optional(t.String()),
  author_is_deleted: t.Optional(t.Boolean()),
  author_path_alias: t.Optional(t.String()),
  authorname: t.Optional(t.String()),
  can_delete: t.Optional(t.Boolean()),
  can_edit: t.Optional(t.Boolean()),
  can_reply: t.Optional(t.Boolean()),
  count_replies: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  datecreate: t.Optional(t.String()),
  datelastpost: t.Optional(t.String()),
  iconfarm: t.Optional(t.String()),
  iconserver: t.Optional(t.String()),
  id: t.Optional(t.String()),
  is_locked: t.Optional(t.Boolean()),
  is_pro: t.Optional(t.Boolean()),
  is_sticky: t.Optional(t.Boolean()),
  last_reply: t.Optional(t.String()),
  lastedit: t.Optional(t.String()),
  message: t.Optional(t.Object({ _content: t.Optional(t.String()) })),
  role: t.Optional(t.String()),
  subject: t.Optional(t.String()),
})

export const TopicReplySchema = t.Object({
  author: t.Optional(t.String()),
  author_is_deleted: t.Optional(t.Boolean()),
  author_path_alias: t.Optional(t.String()),
  authorname: t.Optional(t.String()),
  can_delete: t.Optional(t.Boolean()),
  can_edit: t.Optional(t.Boolean()),
  datecreate: t.Optional(t.String()),
  iconfarm: t.Optional(t.String()),
  iconserver: t.Optional(t.String()),
  id: t.Optional(t.String()),
  is_pro: t.Optional(t.Boolean()),
  lastedit: t.Optional(t.String()),
  message: t.Optional(t.Object({ _content: t.Optional(t.String()) })),
})
