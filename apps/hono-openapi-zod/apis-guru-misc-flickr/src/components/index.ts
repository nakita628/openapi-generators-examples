import * as z from 'zod'

export const AlbumSchema = z
  .object({
    can_comment: z.boolean().exactOptional(),
    count_comments: z.number().exactOptional(),
    count_views: z.number().exactOptional(),
    date_create: z.number().exactOptional(),
    date_update: z.number().exactOptional(),
    description: z.string().exactOptional(),
    farm: z.string().exactOptional(),
    id: z.string().exactOptional(),
    photos: z.number().exactOptional(),
    primary: z.string().exactOptional(),
    secret: z.string().exactOptional(),
    server: z.string().exactOptional(),
    title: z.string().exactOptional(),
    videos: z.number().exactOptional(),
  })
  .meta({ ref: 'Album' })

export type Album = z.infer<typeof AlbumSchema>

export const ContextPhotoSchema = z
  .object({
    farm: z.string().exactOptional(),
    id: z.string().exactOptional(),
    is_faved: z.boolean().exactOptional(),
    license: z.int().exactOptional(),
    media: z.string().exactOptional(),
    owner: z.string().exactOptional(),
    safe: z.boolean().exactOptional(),
    secret: z.string().exactOptional(),
    server: z.string().exactOptional(),
    thumb: z.string().exactOptional(),
    title: z.string().exactOptional(),
    url: z.string().exactOptional(),
  })
  .meta({ ref: 'ContextPhoto' })

export type ContextPhoto = z.infer<typeof ContextPhotoSchema>

export const ContextPhotosSchema = z
  .object({ photos: z.array(ContextPhotoSchema).exactOptional() })
  .meta({ ref: 'ContextPhotos' })

export type ContextPhotos = z.infer<typeof ContextPhotosSchema>

export const CoverSchema = z
  .object({
    farm: z.string().exactOptional(),
    id: z.string().exactOptional(),
    isfamily: z.boolean().exactOptional(),
    isfriend: z.boolean().exactOptional(),
    ispublic: z.boolean().exactOptional(),
    owner: z.string().exactOptional(),
    secret: z.string().exactOptional(),
    server: z.string().exactOptional(),
    title: z.string().exactOptional(),
    y: z.string().exactOptional(),
  })
  .meta({ ref: 'Cover' })

export type Cover = z.infer<typeof CoverSchema>

export const PhotoURLsSchema = z
  .object({
    h: z.string().exactOptional(),
    l: z.string().exactOptional(),
    s: z.string().exactOptional(),
    t: z.string().exactOptional(),
  })
  .meta({ ref: 'PhotoURLs' })

export type PhotoURLs = z.infer<typeof PhotoURLsSchema>

export const GroupSchema = z
  .object({
    blast: z
      .object({
        _content: z.string().exactOptional(),
        date_blast_added: z.string().exactOptional(),
        user_id: z.string().exactOptional(),
      })
      .exactOptional(),
    cover: CoverSchema.exactOptional(),
    coverphoto_farm: z.string().exactOptional(),
    coverphoto_server: z.string().exactOptional(),
    coverphoto_url: PhotoURLsSchema.exactOptional(),
    description: z.object({ _content: z.string().exactOptional() }).exactOptional(),
    iconfarm: z.string().exactOptional(),
    iconserver: z.string().exactOptional(),
    id: z.string().exactOptional(),
    is_admin: z.boolean().exactOptional(),
    is_member: z.boolean().exactOptional(),
    is_moderator: z.boolean().exactOptional(),
    ispoolmoderated: z.boolean().exactOptional(),
    lang: z.string().exactOptional(),
    members: z.object({ _content: z.string().exactOptional() }).exactOptional(),
    name: z.object({ _content: z.string().exactOptional() }).exactOptional(),
    path_alias: z.string().exactOptional(),
    pool_count: z.object({ _content: z.string().exactOptional() }).exactOptional(),
    pool_rows: z.int().exactOptional(),
    privacy: z.object({ _content: z.string().exactOptional() }).exactOptional(),
    restrictions: z
      .object({
        art_ok: z.boolean().exactOptional(),
        has_geo: z.boolean().exactOptional(),
        images_ok: z.boolean().exactOptional(),
        moderate_ok: z.boolean().exactOptional(),
        photos_ok: z.boolean().exactOptional(),
        restricted_ok: z.boolean().exactOptional(),
        safe_ok: z.boolean().exactOptional(),
        screens_ok: z.boolean().exactOptional(),
        videos_ok: z.boolean().exactOptional(),
      })
      .exactOptional(),
    roles: z
      .object({
        admin: z.string().exactOptional(),
        member: z.string().exactOptional(),
        moderator: z.string().exactOptional(),
      })
      .exactOptional(),
    rules: z.object({ _content: z.string().exactOptional() }).exactOptional(),
    throttle: z
      .object({
        count: z.int().exactOptional(),
        mode: z.string().exactOptional(),
        remaining: z.string().exactOptional(),
      })
      .exactOptional(),
    topic_count: z.object({ _content: z.string().exactOptional() }).exactOptional(),
  })
  .meta({ ref: 'Group' })

export type Group = z.infer<typeof GroupSchema>

export const NoteSchema = z
  .object({ description: z.string().exactOptional() })
  .meta({ ref: 'Note' })

export type Note = z.infer<typeof NoteSchema>

export const OwnerSchema = z
  .object({
    iconfarm: z.string().exactOptional(),
    iconserver: z.string().exactOptional(),
    is_ad_free: z.boolean().exactOptional(),
    ispro: z.boolean().exactOptional(),
    location: z.string().exactOptional(),
    noindexfollow: z.boolean().exactOptional(),
    nsid: z.string().exactOptional(),
    path_alias: z.string().exactOptional(),
    realname: z.string().exactOptional(),
    username: z.string().exactOptional(),
  })
  .meta({ ref: 'Owner' })

export type Owner = z.infer<typeof OwnerSchema>

export const PersonSchema = z
  .object({
    can_buy_pro: z.boolean().exactOptional(),
    cover: CoverSchema.exactOptional(),
    coverphoto: PhotoURLsSchema.exactOptional(),
    coverphoto_farm: z.string().exactOptional(),
    coverphoto_server: z.string().exactOptional(),
    description: z.object({ _content: z.string().exactOptional() }).exactOptional(),
    disable_keyboard_shortcuts: z.object({ _content: z.string().exactOptional() }).exactOptional(),
    expire: z.boolean().exactOptional(),
    has_stats: z.boolean().exactOptional(),
    iconfarm: z.string().exactOptional(),
    iconserver: z.string().exactOptional(),
    id: z.string().exactOptional(),
    is_ad_free: z.boolean().exactOptional(),
    ispro: z.boolean().exactOptional(),
    location: z.object({ _content: z.string().exactOptional() }).exactOptional(),
    mbox_sha1sum: z.object({ _content: z.string().exactOptional() }).exactOptional(),
    mobileurl: z.object({ _content: z.string().exactOptional() }).exactOptional(),
    nsid: z.string().exactOptional(),
    path_alias: z.string().exactOptional(),
    photos: z
      .object({
        count: z.object({ _content: z.string().exactOptional() }).exactOptional(),
        firstdate: z.object({ _content: z.string().exactOptional() }).exactOptional(),
        firstdatetaken: z.object({ _content: z.string().exactOptional() }).exactOptional(),
        views: z.object({ _content: z.string().exactOptional() }).exactOptional(),
      })
      .exactOptional(),
    photosurl: z.object({ _content: z.string().exactOptional() }).exactOptional(),
    profileurl: z.object({ _content: z.string().exactOptional() }).exactOptional(),
    realname: z.object({ _content: z.string().exactOptional() }).exactOptional(),
    timezone: z
      .object({
        label: z.string().exactOptional(),
        offset: z.string().exactOptional(),
        timezone_id: z.string().exactOptional(),
      })
      .exactOptional(),
    unread_messages: z.object({ _content: z.string().exactOptional() }).exactOptional(),
    user_secret: z.string().exactOptional(),
    username: z.object({ _content: z.string().exactOptional() }).exactOptional(),
    yintl: z.string().exactOptional(),
  })
  .meta({ ref: 'Person' })

export type Person = z.infer<typeof PersonSchema>

export const TagSchema = z
  .object({
    _content: z.string().exactOptional(),
    author: z.string().exactOptional(),
    authorname: z.string().exactOptional(),
    id: z.string().exactOptional(),
    machine_tag: z.boolean().exactOptional(),
    raw: z.string().exactOptional(),
  })
  .meta({ ref: 'Tag' })

export type Tag = z.infer<typeof TagSchema>

export const URLSchema = z
  .object({ _content: z.string().exactOptional(), type: z.string().exactOptional() })
  .meta({ ref: 'URL' })

export type URL = z.infer<typeof URLSchema>

export const PhotoSchema = z
  .object({
    comments: z.object({ _content: z.string().exactOptional() }).exactOptional(),
    dates: z
      .object({
        lastupdate: z.string().exactOptional(),
        posted: z.string().exactOptional(),
        taken: z.string().exactOptional(),
        takengranularity: z.string().exactOptional(),
        takenunknown: z.boolean().exactOptional(),
      })
      .exactOptional(),
    dateuploaded: z.string().exactOptional(),
    description: z.object({ _content: z.string().exactOptional() }).exactOptional(),
    editability: z
      .object({ canaddmeta: z.boolean().exactOptional(), cancomment: z.boolean().exactOptional() })
      .exactOptional(),
    farm: z.string().exactOptional(),
    id: z.string().exactOptional(),
    isfavorite: z.boolean().exactOptional(),
    license: z.string().exactOptional(),
    media: z.string().exactOptional(),
    notes: z.object({ note: z.array(NoteSchema).exactOptional() }).exactOptional(),
    originalsecret: z.string().exactOptional(),
    owner: OwnerSchema.exactOptional(),
    people: z.object({ haspeople: z.boolean().exactOptional() }).exactOptional(),
    permissions: z
      .object({ permaddmeta: z.string().exactOptional(), permcomment: z.string().exactOptional() })
      .exactOptional(),
    publiceditability: z
      .object({ canaddmeta: z.boolean().exactOptional(), cancomment: z.boolean().exactOptional() })
      .exactOptional(),
    rotation: z.string().exactOptional(),
    safe: z.boolean().exactOptional(),
    safety_level: z.string().exactOptional(),
    secret: z.string().exactOptional(),
    server: z.string().exactOptional(),
    tags: z.object({ tag: z.array(TagSchema).exactOptional() }).exactOptional(),
    title: z.object({ _content: z.string().exactOptional() }).exactOptional(),
    urls: z.object({ url: z.array(URLSchema).exactOptional() }).exactOptional(),
    usage: z
      .object({
        canblog: z.boolean().exactOptional(),
        candownload: z.boolean().exactOptional(),
        canprint: z.boolean().exactOptional(),
        canshare: z.boolean().exactOptional(),
      })
      .exactOptional(),
    views: z.string().exactOptional(),
    visibility: z
      .object({
        isfamily: z.boolean().exactOptional(),
        isfriend: z.boolean().exactOptional(),
        ispublic: z.boolean().exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'Photo' })

export type Photo = z.infer<typeof PhotoSchema>

export const SizeSchema = z
  .object({
    height: z.number().exactOptional(),
    label: z.string().exactOptional(),
    media: z.string().exactOptional(),
    source: z.string().exactOptional(),
    url: z.string().exactOptional(),
    width: z.number().exactOptional(),
  })
  .meta({ ref: 'Size' })

export type Size = z.infer<typeof SizeSchema>

export const StatSchema = z.string().meta({ ref: 'Stat' })

export type Stat = z.infer<typeof StatSchema>

export const TopicSchema = z
  .object({
    author: z.string().exactOptional(),
    author_is_deleted: z.boolean().exactOptional(),
    author_path_alias: z.string().exactOptional(),
    authorname: z.string().exactOptional(),
    can_delete: z.boolean().exactOptional(),
    can_edit: z.boolean().exactOptional(),
    can_reply: z.boolean().exactOptional(),
    count_replies: z.int().exactOptional(),
    datecreate: z.string().exactOptional(),
    datelastpost: z.string().exactOptional(),
    iconfarm: z.string().exactOptional(),
    iconserver: z.string().exactOptional(),
    id: z.string().exactOptional(),
    is_locked: z.boolean().exactOptional(),
    is_pro: z.boolean().exactOptional(),
    is_sticky: z.boolean().exactOptional(),
    last_reply: z.string().exactOptional(),
    lastedit: z.string().exactOptional(),
    message: z.object({ _content: z.string().exactOptional() }).exactOptional(),
    role: z.string().exactOptional(),
    subject: z.string().exactOptional(),
  })
  .meta({ ref: 'Topic' })

export type Topic = z.infer<typeof TopicSchema>

export const TopicReplySchema = z
  .object({
    author: z.string().exactOptional(),
    author_is_deleted: z.boolean().exactOptional(),
    author_path_alias: z.string().exactOptional(),
    authorname: z.string().exactOptional(),
    can_delete: z.boolean().exactOptional(),
    can_edit: z.boolean().exactOptional(),
    datecreate: z.string().exactOptional(),
    iconfarm: z.string().exactOptional(),
    iconserver: z.string().exactOptional(),
    id: z.string().exactOptional(),
    is_pro: z.boolean().exactOptional(),
    lastedit: z.string().exactOptional(),
    message: z.object({ _content: z.string().exactOptional() }).exactOptional(),
  })
  .meta({ ref: 'TopicReply' })

export type TopicReply = z.infer<typeof TopicReplySchema>
