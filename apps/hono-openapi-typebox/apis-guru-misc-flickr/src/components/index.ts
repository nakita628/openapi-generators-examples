import { Type, type Static } from 'typebox'

export const AlbumSchema = Type.Object(
  {
    can_comment: Type.Optional(Type.Boolean()),
    count_comments: Type.Optional(Type.Number()),
    count_views: Type.Optional(Type.Number()),
    date_create: Type.Optional(Type.Number()),
    date_update: Type.Optional(Type.Number()),
    description: Type.Optional(Type.String()),
    farm: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    photos: Type.Optional(Type.Number()),
    primary: Type.Optional(Type.String()),
    secret: Type.Optional(Type.String()),
    server: Type.Optional(Type.String()),
    title: Type.Optional(Type.String()),
    videos: Type.Optional(Type.Number()),
  },
  { ref: 'Album' },
)

export type Album = Static<typeof AlbumSchema>

export const ContextPhotoSchema = Type.Object(
  {
    farm: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    is_faved: Type.Optional(Type.Boolean()),
    license: Type.Optional(Type.Integer()),
    media: Type.Optional(Type.String()),
    owner: Type.Optional(Type.String()),
    safe: Type.Optional(Type.Boolean()),
    secret: Type.Optional(Type.String()),
    server: Type.Optional(Type.String()),
    thumb: Type.Optional(Type.String()),
    title: Type.Optional(Type.String()),
    url: Type.Optional(Type.String()),
  },
  { ref: 'ContextPhoto' },
)

export type ContextPhoto = Static<typeof ContextPhotoSchema>

export const ContextPhotosSchema = Type.Object(
  { photos: Type.Optional(Type.Array(ContextPhotoSchema)) },
  { ref: 'ContextPhotos' },
)

export type ContextPhotos = Static<typeof ContextPhotosSchema>

export const CoverSchema = Type.Object(
  {
    farm: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    isfamily: Type.Optional(Type.Boolean()),
    isfriend: Type.Optional(Type.Boolean()),
    ispublic: Type.Optional(Type.Boolean()),
    owner: Type.Optional(Type.String()),
    secret: Type.Optional(Type.String()),
    server: Type.Optional(Type.String()),
    title: Type.Optional(Type.String()),
    y: Type.Optional(Type.String()),
  },
  { ref: 'Cover' },
)

export type Cover = Static<typeof CoverSchema>

export const PhotoURLsSchema = Type.Object(
  {
    h: Type.Optional(Type.String()),
    l: Type.Optional(Type.String()),
    s: Type.Optional(Type.String()),
    t: Type.Optional(Type.String()),
  },
  { ref: 'PhotoURLs' },
)

export type PhotoURLs = Static<typeof PhotoURLsSchema>

export const GroupSchema = Type.Object(
  {
    blast: Type.Optional(
      Type.Object({
        _content: Type.Optional(Type.String()),
        date_blast_added: Type.Optional(Type.String()),
        user_id: Type.Optional(Type.String()),
      }),
    ),
    cover: Type.Optional(CoverSchema),
    coverphoto_farm: Type.Optional(Type.String()),
    coverphoto_server: Type.Optional(Type.String()),
    coverphoto_url: Type.Optional(PhotoURLsSchema),
    description: Type.Optional(Type.Object({ _content: Type.Optional(Type.String()) })),
    iconfarm: Type.Optional(Type.String()),
    iconserver: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    is_admin: Type.Optional(Type.Boolean()),
    is_member: Type.Optional(Type.Boolean()),
    is_moderator: Type.Optional(Type.Boolean()),
    ispoolmoderated: Type.Optional(Type.Boolean()),
    lang: Type.Optional(Type.String()),
    members: Type.Optional(Type.Object({ _content: Type.Optional(Type.String()) })),
    name: Type.Optional(Type.Object({ _content: Type.Optional(Type.String()) })),
    path_alias: Type.Optional(Type.String()),
    pool_count: Type.Optional(Type.Object({ _content: Type.Optional(Type.String()) })),
    pool_rows: Type.Optional(Type.Integer()),
    privacy: Type.Optional(Type.Object({ _content: Type.Optional(Type.String()) })),
    restrictions: Type.Optional(
      Type.Object({
        art_ok: Type.Optional(Type.Boolean()),
        has_geo: Type.Optional(Type.Boolean()),
        images_ok: Type.Optional(Type.Boolean()),
        moderate_ok: Type.Optional(Type.Boolean()),
        photos_ok: Type.Optional(Type.Boolean()),
        restricted_ok: Type.Optional(Type.Boolean()),
        safe_ok: Type.Optional(Type.Boolean()),
        screens_ok: Type.Optional(Type.Boolean()),
        videos_ok: Type.Optional(Type.Boolean()),
      }),
    ),
    roles: Type.Optional(
      Type.Object({
        admin: Type.Optional(Type.String()),
        member: Type.Optional(Type.String()),
        moderator: Type.Optional(Type.String()),
      }),
    ),
    rules: Type.Optional(Type.Object({ _content: Type.Optional(Type.String()) })),
    throttle: Type.Optional(
      Type.Object({
        count: Type.Optional(Type.Integer()),
        mode: Type.Optional(Type.String()),
        remaining: Type.Optional(Type.String()),
      }),
    ),
    topic_count: Type.Optional(Type.Object({ _content: Type.Optional(Type.String()) })),
  },
  { ref: 'Group' },
)

export type Group = Static<typeof GroupSchema>

export const NoteSchema = Type.Object(
  { description: Type.Optional(Type.String()) },
  { ref: 'Note' },
)

export type Note = Static<typeof NoteSchema>

export const OwnerSchema = Type.Object(
  {
    iconfarm: Type.Optional(Type.String()),
    iconserver: Type.Optional(Type.String()),
    is_ad_free: Type.Optional(Type.Boolean()),
    ispro: Type.Optional(Type.Boolean()),
    location: Type.Optional(Type.String()),
    noindexfollow: Type.Optional(Type.Boolean()),
    nsid: Type.Optional(Type.String()),
    path_alias: Type.Optional(Type.String()),
    realname: Type.Optional(Type.String()),
    username: Type.Optional(Type.String()),
  },
  { ref: 'Owner' },
)

export type Owner = Static<typeof OwnerSchema>

export const PersonSchema = Type.Object(
  {
    can_buy_pro: Type.Optional(Type.Boolean()),
    cover: Type.Optional(CoverSchema),
    coverphoto: Type.Optional(PhotoURLsSchema),
    coverphoto_farm: Type.Optional(Type.String()),
    coverphoto_server: Type.Optional(Type.String()),
    description: Type.Optional(Type.Object({ _content: Type.Optional(Type.String()) })),
    disable_keyboard_shortcuts: Type.Optional(
      Type.Object({ _content: Type.Optional(Type.String()) }),
    ),
    expire: Type.Optional(Type.Boolean()),
    has_stats: Type.Optional(Type.Boolean()),
    iconfarm: Type.Optional(Type.String()),
    iconserver: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    is_ad_free: Type.Optional(Type.Boolean()),
    ispro: Type.Optional(Type.Boolean()),
    location: Type.Optional(Type.Object({ _content: Type.Optional(Type.String()) })),
    mbox_sha1sum: Type.Optional(Type.Object({ _content: Type.Optional(Type.String()) })),
    mobileurl: Type.Optional(Type.Object({ _content: Type.Optional(Type.String()) })),
    nsid: Type.Optional(Type.String()),
    path_alias: Type.Optional(Type.String()),
    photos: Type.Optional(
      Type.Object({
        count: Type.Optional(Type.Object({ _content: Type.Optional(Type.String()) })),
        firstdate: Type.Optional(Type.Object({ _content: Type.Optional(Type.String()) })),
        firstdatetaken: Type.Optional(Type.Object({ _content: Type.Optional(Type.String()) })),
        views: Type.Optional(Type.Object({ _content: Type.Optional(Type.String()) })),
      }),
    ),
    photosurl: Type.Optional(Type.Object({ _content: Type.Optional(Type.String()) })),
    profileurl: Type.Optional(Type.Object({ _content: Type.Optional(Type.String()) })),
    realname: Type.Optional(Type.Object({ _content: Type.Optional(Type.String()) })),
    timezone: Type.Optional(
      Type.Object({
        label: Type.Optional(Type.String()),
        offset: Type.Optional(Type.String()),
        timezone_id: Type.Optional(Type.String()),
      }),
    ),
    unread_messages: Type.Optional(Type.Object({ _content: Type.Optional(Type.String()) })),
    user_secret: Type.Optional(Type.String()),
    username: Type.Optional(Type.Object({ _content: Type.Optional(Type.String()) })),
    yintl: Type.Optional(Type.String()),
  },
  { ref: 'Person' },
)

export type Person = Static<typeof PersonSchema>

export const TagSchema = Type.Object(
  {
    _content: Type.Optional(Type.String()),
    author: Type.Optional(Type.String()),
    authorname: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    machine_tag: Type.Optional(Type.Boolean()),
    raw: Type.Optional(Type.String()),
  },
  { ref: 'Tag' },
)

export type Tag = Static<typeof TagSchema>

export const URLSchema = Type.Object(
  { _content: Type.Optional(Type.String()), type: Type.Optional(Type.String()) },
  { ref: 'URL' },
)

export type URL = Static<typeof URLSchema>

export const PhotoSchema = Type.Object(
  {
    comments: Type.Optional(Type.Object({ _content: Type.Optional(Type.String()) })),
    dates: Type.Optional(
      Type.Object({
        lastupdate: Type.Optional(Type.String()),
        posted: Type.Optional(Type.String()),
        taken: Type.Optional(Type.String()),
        takengranularity: Type.Optional(Type.String()),
        takenunknown: Type.Optional(Type.Boolean()),
      }),
    ),
    dateuploaded: Type.Optional(Type.String()),
    description: Type.Optional(Type.Object({ _content: Type.Optional(Type.String()) })),
    editability: Type.Optional(
      Type.Object({
        canaddmeta: Type.Optional(Type.Boolean()),
        cancomment: Type.Optional(Type.Boolean()),
      }),
    ),
    farm: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    isfavorite: Type.Optional(Type.Boolean()),
    license: Type.Optional(Type.String()),
    media: Type.Optional(Type.String()),
    notes: Type.Optional(Type.Object({ note: Type.Optional(Type.Array(NoteSchema)) })),
    originalsecret: Type.Optional(Type.String()),
    owner: Type.Optional(OwnerSchema),
    people: Type.Optional(Type.Object({ haspeople: Type.Optional(Type.Boolean()) })),
    permissions: Type.Optional(
      Type.Object({
        permaddmeta: Type.Optional(Type.String()),
        permcomment: Type.Optional(Type.String()),
      }),
    ),
    publiceditability: Type.Optional(
      Type.Object({
        canaddmeta: Type.Optional(Type.Boolean()),
        cancomment: Type.Optional(Type.Boolean()),
      }),
    ),
    rotation: Type.Optional(Type.String()),
    safe: Type.Optional(Type.Boolean()),
    safety_level: Type.Optional(Type.String()),
    secret: Type.Optional(Type.String()),
    server: Type.Optional(Type.String()),
    tags: Type.Optional(Type.Object({ tag: Type.Optional(Type.Array(TagSchema)) })),
    title: Type.Optional(Type.Object({ _content: Type.Optional(Type.String()) })),
    urls: Type.Optional(Type.Object({ url: Type.Optional(Type.Array(URLSchema)) })),
    usage: Type.Optional(
      Type.Object({
        canblog: Type.Optional(Type.Boolean()),
        candownload: Type.Optional(Type.Boolean()),
        canprint: Type.Optional(Type.Boolean()),
        canshare: Type.Optional(Type.Boolean()),
      }),
    ),
    views: Type.Optional(Type.String()),
    visibility: Type.Optional(
      Type.Object({
        isfamily: Type.Optional(Type.Boolean()),
        isfriend: Type.Optional(Type.Boolean()),
        ispublic: Type.Optional(Type.Boolean()),
      }),
    ),
  },
  { ref: 'Photo' },
)

export type Photo = Static<typeof PhotoSchema>

export const SizeSchema = Type.Object(
  {
    height: Type.Optional(Type.Number()),
    label: Type.Optional(Type.String()),
    media: Type.Optional(Type.String()),
    source: Type.Optional(Type.String()),
    url: Type.Optional(Type.String()),
    width: Type.Optional(Type.Number()),
  },
  { ref: 'Size' },
)

export type Size = Static<typeof SizeSchema>

export const StatSchema = Type.String({ ref: 'Stat' })

export type Stat = Static<typeof StatSchema>

export const TopicSchema = Type.Object(
  {
    author: Type.Optional(Type.String()),
    author_is_deleted: Type.Optional(Type.Boolean()),
    author_path_alias: Type.Optional(Type.String()),
    authorname: Type.Optional(Type.String()),
    can_delete: Type.Optional(Type.Boolean()),
    can_edit: Type.Optional(Type.Boolean()),
    can_reply: Type.Optional(Type.Boolean()),
    count_replies: Type.Optional(Type.Integer()),
    datecreate: Type.Optional(Type.String()),
    datelastpost: Type.Optional(Type.String()),
    iconfarm: Type.Optional(Type.String()),
    iconserver: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    is_locked: Type.Optional(Type.Boolean()),
    is_pro: Type.Optional(Type.Boolean()),
    is_sticky: Type.Optional(Type.Boolean()),
    last_reply: Type.Optional(Type.String()),
    lastedit: Type.Optional(Type.String()),
    message: Type.Optional(Type.Object({ _content: Type.Optional(Type.String()) })),
    role: Type.Optional(Type.String()),
    subject: Type.Optional(Type.String()),
  },
  { ref: 'Topic' },
)

export type Topic = Static<typeof TopicSchema>

export const TopicReplySchema = Type.Object(
  {
    author: Type.Optional(Type.String()),
    author_is_deleted: Type.Optional(Type.Boolean()),
    author_path_alias: Type.Optional(Type.String()),
    authorname: Type.Optional(Type.String()),
    can_delete: Type.Optional(Type.Boolean()),
    can_edit: Type.Optional(Type.Boolean()),
    datecreate: Type.Optional(Type.String()),
    iconfarm: Type.Optional(Type.String()),
    iconserver: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    is_pro: Type.Optional(Type.Boolean()),
    lastedit: Type.Optional(Type.String()),
    message: Type.Optional(Type.Object({ _content: Type.Optional(Type.String()) })),
  },
  { ref: 'TopicReply' },
)

export type TopicReply = Static<typeof TopicReplySchema>
