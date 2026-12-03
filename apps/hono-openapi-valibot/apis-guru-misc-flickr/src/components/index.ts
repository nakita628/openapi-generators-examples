import * as v from 'valibot'

export const AlbumSchema = v.pipe(
  v.partial(
    v.object({
      can_comment: v.boolean(),
      count_comments: v.number(),
      count_views: v.number(),
      date_create: v.number(),
      date_update: v.number(),
      description: v.string(),
      farm: v.string(),
      id: v.string(),
      photos: v.number(),
      primary: v.string(),
      secret: v.string(),
      server: v.string(),
      title: v.string(),
      videos: v.number(),
    }),
  ),
  v.metadata({ ref: 'Album' }),
)

export type Album = v.InferOutput<typeof AlbumSchema>

export const ContextPhotoSchema = v.pipe(
  v.partial(
    v.object({
      farm: v.string(),
      id: v.string(),
      is_faved: v.boolean(),
      license: v.pipe(v.number(), v.integer()),
      media: v.string(),
      owner: v.string(),
      safe: v.boolean(),
      secret: v.string(),
      server: v.string(),
      thumb: v.string(),
      title: v.string(),
      url: v.string(),
    }),
  ),
  v.metadata({ ref: 'ContextPhoto' }),
)

export type ContextPhoto = v.InferOutput<typeof ContextPhotoSchema>

export const ContextPhotosSchema = v.pipe(
  v.partial(v.object({ photos: v.array(ContextPhotoSchema) })),
  v.metadata({ ref: 'ContextPhotos' }),
)

export type ContextPhotos = v.InferOutput<typeof ContextPhotosSchema>

export const CoverSchema = v.pipe(
  v.partial(
    v.object({
      farm: v.string(),
      id: v.string(),
      isfamily: v.boolean(),
      isfriend: v.boolean(),
      ispublic: v.boolean(),
      owner: v.string(),
      secret: v.string(),
      server: v.string(),
      title: v.string(),
      y: v.string(),
    }),
  ),
  v.metadata({ ref: 'Cover' }),
)

export type Cover = v.InferOutput<typeof CoverSchema>

export const PhotoURLsSchema = v.pipe(
  v.partial(v.object({ h: v.string(), l: v.string(), s: v.string(), t: v.string() })),
  v.metadata({ ref: 'PhotoURLs' }),
)

export type PhotoURLs = v.InferOutput<typeof PhotoURLsSchema>

export const GroupSchema = v.pipe(
  v.partial(
    v.object({
      blast: v.partial(
        v.object({ _content: v.string(), date_blast_added: v.string(), user_id: v.string() }),
      ),
      cover: CoverSchema,
      coverphoto_farm: v.string(),
      coverphoto_server: v.string(),
      coverphoto_url: PhotoURLsSchema,
      description: v.partial(v.object({ _content: v.string() })),
      iconfarm: v.string(),
      iconserver: v.string(),
      id: v.string(),
      is_admin: v.boolean(),
      is_member: v.boolean(),
      is_moderator: v.boolean(),
      ispoolmoderated: v.boolean(),
      lang: v.string(),
      members: v.partial(v.object({ _content: v.string() })),
      name: v.partial(v.object({ _content: v.string() })),
      path_alias: v.string(),
      pool_count: v.partial(v.object({ _content: v.string() })),
      pool_rows: v.pipe(v.number(), v.integer()),
      privacy: v.partial(v.object({ _content: v.string() })),
      restrictions: v.partial(
        v.object({
          art_ok: v.boolean(),
          has_geo: v.boolean(),
          images_ok: v.boolean(),
          moderate_ok: v.boolean(),
          photos_ok: v.boolean(),
          restricted_ok: v.boolean(),
          safe_ok: v.boolean(),
          screens_ok: v.boolean(),
          videos_ok: v.boolean(),
        }),
      ),
      roles: v.partial(v.object({ admin: v.string(), member: v.string(), moderator: v.string() })),
      rules: v.partial(v.object({ _content: v.string() })),
      throttle: v.partial(
        v.object({
          count: v.pipe(v.number(), v.integer()),
          mode: v.string(),
          remaining: v.string(),
        }),
      ),
      topic_count: v.partial(v.object({ _content: v.string() })),
    }),
  ),
  v.metadata({ ref: 'Group' }),
)

export type Group = v.InferOutput<typeof GroupSchema>

export const NoteSchema = v.pipe(
  v.partial(v.object({ description: v.string() })),
  v.metadata({ ref: 'Note' }),
)

export type Note = v.InferOutput<typeof NoteSchema>

export const OwnerSchema = v.pipe(
  v.partial(
    v.object({
      iconfarm: v.string(),
      iconserver: v.string(),
      is_ad_free: v.boolean(),
      ispro: v.boolean(),
      location: v.string(),
      noindexfollow: v.boolean(),
      nsid: v.string(),
      path_alias: v.string(),
      realname: v.string(),
      username: v.string(),
    }),
  ),
  v.metadata({ ref: 'Owner' }),
)

export type Owner = v.InferOutput<typeof OwnerSchema>

export const PersonSchema = v.pipe(
  v.partial(
    v.object({
      can_buy_pro: v.boolean(),
      cover: CoverSchema,
      coverphoto: PhotoURLsSchema,
      coverphoto_farm: v.string(),
      coverphoto_server: v.string(),
      description: v.partial(v.object({ _content: v.string() })),
      disable_keyboard_shortcuts: v.partial(v.object({ _content: v.string() })),
      expire: v.boolean(),
      has_stats: v.boolean(),
      iconfarm: v.string(),
      iconserver: v.string(),
      id: v.string(),
      is_ad_free: v.boolean(),
      ispro: v.boolean(),
      location: v.partial(v.object({ _content: v.string() })),
      mbox_sha1sum: v.partial(v.object({ _content: v.string() })),
      mobileurl: v.partial(v.object({ _content: v.string() })),
      nsid: v.string(),
      path_alias: v.string(),
      photos: v.partial(
        v.object({
          count: v.partial(v.object({ _content: v.string() })),
          firstdate: v.partial(v.object({ _content: v.string() })),
          firstdatetaken: v.partial(v.object({ _content: v.string() })),
          views: v.partial(v.object({ _content: v.string() })),
        }),
      ),
      photosurl: v.partial(v.object({ _content: v.string() })),
      profileurl: v.partial(v.object({ _content: v.string() })),
      realname: v.partial(v.object({ _content: v.string() })),
      timezone: v.partial(
        v.object({ label: v.string(), offset: v.string(), timezone_id: v.string() }),
      ),
      unread_messages: v.partial(v.object({ _content: v.string() })),
      user_secret: v.string(),
      username: v.partial(v.object({ _content: v.string() })),
      yintl: v.string(),
    }),
  ),
  v.metadata({ ref: 'Person' }),
)

export type Person = v.InferOutput<typeof PersonSchema>

export const TagSchema = v.pipe(
  v.partial(
    v.object({
      _content: v.string(),
      author: v.string(),
      authorname: v.string(),
      id: v.string(),
      machine_tag: v.boolean(),
      raw: v.string(),
    }),
  ),
  v.metadata({ ref: 'Tag' }),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const URLSchema = v.pipe(
  v.partial(v.object({ _content: v.string(), type: v.string() })),
  v.metadata({ ref: 'URL' }),
)

export type URL = v.InferOutput<typeof URLSchema>

export const PhotoSchema = v.pipe(
  v.partial(
    v.object({
      comments: v.partial(v.object({ _content: v.string() })),
      dates: v.partial(
        v.object({
          lastupdate: v.string(),
          posted: v.string(),
          taken: v.string(),
          takengranularity: v.string(),
          takenunknown: v.boolean(),
        }),
      ),
      dateuploaded: v.string(),
      description: v.partial(v.object({ _content: v.string() })),
      editability: v.partial(v.object({ canaddmeta: v.boolean(), cancomment: v.boolean() })),
      farm: v.string(),
      id: v.string(),
      isfavorite: v.boolean(),
      license: v.string(),
      media: v.string(),
      notes: v.partial(v.object({ note: v.array(NoteSchema) })),
      originalsecret: v.string(),
      owner: OwnerSchema,
      people: v.partial(v.object({ haspeople: v.boolean() })),
      permissions: v.partial(v.object({ permaddmeta: v.string(), permcomment: v.string() })),
      publiceditability: v.partial(v.object({ canaddmeta: v.boolean(), cancomment: v.boolean() })),
      rotation: v.string(),
      safe: v.boolean(),
      safety_level: v.string(),
      secret: v.string(),
      server: v.string(),
      tags: v.partial(v.object({ tag: v.array(TagSchema) })),
      title: v.partial(v.object({ _content: v.string() })),
      urls: v.partial(v.object({ url: v.array(URLSchema) })),
      usage: v.partial(
        v.object({
          canblog: v.boolean(),
          candownload: v.boolean(),
          canprint: v.boolean(),
          canshare: v.boolean(),
        }),
      ),
      views: v.string(),
      visibility: v.partial(
        v.object({ isfamily: v.boolean(), isfriend: v.boolean(), ispublic: v.boolean() }),
      ),
    }),
  ),
  v.metadata({ ref: 'Photo' }),
)

export type Photo = v.InferOutput<typeof PhotoSchema>

export const SizeSchema = v.pipe(
  v.partial(
    v.object({
      height: v.number(),
      label: v.string(),
      media: v.string(),
      source: v.string(),
      url: v.string(),
      width: v.number(),
    }),
  ),
  v.metadata({ ref: 'Size' }),
)

export type Size = v.InferOutput<typeof SizeSchema>

export const StatSchema = v.pipe(v.string(), v.metadata({ ref: 'Stat' }))

export type Stat = v.InferOutput<typeof StatSchema>

export const TopicSchema = v.pipe(
  v.partial(
    v.object({
      author: v.string(),
      author_is_deleted: v.boolean(),
      author_path_alias: v.string(),
      authorname: v.string(),
      can_delete: v.boolean(),
      can_edit: v.boolean(),
      can_reply: v.boolean(),
      count_replies: v.pipe(v.number(), v.integer()),
      datecreate: v.string(),
      datelastpost: v.string(),
      iconfarm: v.string(),
      iconserver: v.string(),
      id: v.string(),
      is_locked: v.boolean(),
      is_pro: v.boolean(),
      is_sticky: v.boolean(),
      last_reply: v.string(),
      lastedit: v.string(),
      message: v.partial(v.object({ _content: v.string() })),
      role: v.string(),
      subject: v.string(),
    }),
  ),
  v.metadata({ ref: 'Topic' }),
)

export type Topic = v.InferOutput<typeof TopicSchema>

export const TopicReplySchema = v.pipe(
  v.partial(
    v.object({
      author: v.string(),
      author_is_deleted: v.boolean(),
      author_path_alias: v.string(),
      authorname: v.string(),
      can_delete: v.boolean(),
      can_edit: v.boolean(),
      datecreate: v.string(),
      iconfarm: v.string(),
      iconserver: v.string(),
      id: v.string(),
      is_pro: v.boolean(),
      lastedit: v.string(),
      message: v.partial(v.object({ _content: v.string() })),
    }),
  ),
  v.metadata({ ref: 'TopicReply' }),
)

export type TopicReply = v.InferOutput<typeof TopicReplySchema>
