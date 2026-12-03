import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AlbumSchema = z.object({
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

export type Album = z.infer<typeof AlbumSchema>

export const ContextPhotoSchema = z.object({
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

export type ContextPhoto = z.infer<typeof ContextPhotoSchema>

export const ContextPhotosSchema = z.object({ photos: z.array(ContextPhotoSchema).exactOptional() })

export type ContextPhotos = z.infer<typeof ContextPhotosSchema>

export const CoverSchema = z.object({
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

export type Cover = z.infer<typeof CoverSchema>

export const PhotoURLsSchema = z.object({
  h: z.string().exactOptional(),
  l: z.string().exactOptional(),
  s: z.string().exactOptional(),
  t: z.string().exactOptional(),
})

export type PhotoURLs = z.infer<typeof PhotoURLsSchema>

export const GroupSchema = z.object({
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

export type Group = z.infer<typeof GroupSchema>

export const NoteSchema = z.object({ description: z.string().exactOptional() })

export type Note = z.infer<typeof NoteSchema>

export const OwnerSchema = z.object({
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

export type Owner = z.infer<typeof OwnerSchema>

export const PersonSchema = z.object({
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

export type Person = z.infer<typeof PersonSchema>

export const TagSchema = z.object({
  _content: z.string().exactOptional(),
  author: z.string().exactOptional(),
  authorname: z.string().exactOptional(),
  id: z.string().exactOptional(),
  machine_tag: z.boolean().exactOptional(),
  raw: z.string().exactOptional(),
})

export type Tag = z.infer<typeof TagSchema>

export const URLSchema = z.object({
  _content: z.string().exactOptional(),
  type: z.string().exactOptional(),
})

export type URL = z.infer<typeof URLSchema>

export const PhotoSchema = z.object({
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

export type Photo = z.infer<typeof PhotoSchema>

export const SizeSchema = z.object({
  height: z.number().exactOptional(),
  label: z.string().exactOptional(),
  media: z.string().exactOptional(),
  source: z.string().exactOptional(),
  url: z.string().exactOptional(),
  width: z.number().exactOptional(),
})

export type Size = z.infer<typeof SizeSchema>

export const StatSchema = z.string()

export type Stat = z.infer<typeof StatSchema>

export const TopicSchema = z.object({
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

export type Topic = z.infer<typeof TopicSchema>

export const TopicReplySchema = z.object({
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

export type TopicReply = z.infer<typeof TopicReplySchema>

export const getOauthAccessTokenHandler = defineHandler({
  query: z.object({
    oauth_consumer_key: z.string(),
    oauth_nonce: z.string(),
    oauth_timestamp: z.string().regex(/^[0-9]+$/),
    oauth_signature_method: z.string(),
    oauth_version: z.string(),
    oauth_signature: z.string(),
    oauth_verifier: z.string(),
    oauth_token: z.string(),
  }),
  response: z.string(),
})

export const getOauthRequestTokenHandler = defineHandler({
  query: z.object({
    oauth_consumer_key: z.string(),
    oauth_nonce: z.string(),
    oauth_timestamp: z.string().regex(/^[0-9]+$/),
    oauth_signature_method: z.string(),
    oauth_version: z.string(),
    oauth_signature: z.string(),
    oauth_callback: z.string().regex(/^http.*$/),
  }),
  response: z.string(),
})

export const getRestMethodFlickrFavoritesGetContextHandler = defineHandler({
  query: z.object({
    api_key: z.string(),
    photo_id: z.string().regex(/^[0-9]+$/),
    user_id: z
      .string()
      .regex(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/)
      .exactOptional(),
  }),
  response: z.object({
    count: z.object({ _content: z.string().exactOptional() }).exactOptional(),
    nextphoto: ContextPhotoSchema.exactOptional(),
    prevphoto: ContextPhotoSchema.exactOptional(),
    stat: StatSchema.exactOptional(),
  }),
})

export const getRestMethodFlickrFavoritesGetListHandler = defineHandler({
  query: z.object({
    api_key: z.string(),
    user_id: z.string(),
    min_fave_date: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    max_fave_date: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
  }),
  response: z.object({
    page: z.number().exactOptional(),
    pages: z.number().exactOptional(),
    perpage: z.number().exactOptional(),
    photos: z.array(PhotoSchema).exactOptional(),
    total: z.number().exactOptional(),
  }),
})

export const getRestMethodFlickrGalleriesGetPhotosHandler = defineHandler({
  query: z.object({ api_key: z.string(), gallery_id: z.string() }),
  response: z.object({ photos: z.array(PhotoSchema).exactOptional() }),
})

export const getRestMethodFlickrGroupsDiscussRepliesGetInfoHandler = defineHandler({
  query: z.object({
    api_key: z.string(),
    group_id: z
      .string()
      .regex(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/)
      .exactOptional(),
    topic_id: z.string().regex(/^[0-9]+$/),
    reply_id: z.string().regex(/^[0-9]+$/),
  }),
  response: z.object({ reply: TopicReplySchema.exactOptional(), stat: StatSchema.exactOptional() }),
})

export const getRestMethodFlickrGroupsDiscussTopicsGetInfoHandler = defineHandler({
  query: z.object({
    api_key: z.string(),
    group_id: z
      .string()
      .regex(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/)
      .exactOptional(),
    topic_id: z.string().regex(/^[0-9]+$/),
  }),
  response: z.object({ stat: StatSchema.exactOptional(), topic: TopicSchema.exactOptional() }),
})

export const getRestMethodFlickrGroupsDiscussTopicsGetListHandler = defineHandler({
  query: z.object({
    api_key: z.string(),
    group_id: z
      .string()
      .regex(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/)
      .exactOptional(),
    page: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
  }),
  response: z.object({
    iconfarm: z.number().exactOptional(),
    iconserver: z.number().exactOptional(),
    ispoolmoderated: z.boolean().exactOptional(),
    lang: z.string().exactOptional(),
    members: z.number().exactOptional(),
    name: z.string().exactOptional(),
    page: z.number().exactOptional(),
    pages: z.number().exactOptional(),
    per_page: z.number().exactOptional(),
    privacy: z.number().exactOptional(),
    topics: z.array(TopicSchema).exactOptional(),
    total: z.number().exactOptional(),
  }),
})

export const getRestMethodFlickrGroupsGetInfoHandler = defineHandler({
  query: z.object({
    api_key: z.string(),
    group_id: z
      .string()
      .regex(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/)
      .exactOptional(),
    group_path_alias: z.string().exactOptional(),
    lang: z.string().exactOptional(),
  }),
  response: z.object({ group: GroupSchema.exactOptional(), stat: StatSchema.exactOptional() }),
})

export const getRestMethodFlickrGroupsPoolsGetContextHandler = defineHandler({
  query: z.object({
    api_key: z.string(),
    photo_id: z.string().regex(/^[0-9]+$/),
    group_id: z
      .string()
      .regex(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/)
      .exactOptional(),
  }),
  response: z.object({
    count: z.object({ _content: z.string().exactOptional() }).exactOptional(),
    nextphoto: ContextPhotoSchema.exactOptional(),
    prevphoto: ContextPhotoSchema.exactOptional(),
    stat: StatSchema.exactOptional(),
  }),
})

export const getRestMethodFlickrGroupsPoolsGetPhotosHandler = defineHandler({
  query: z.object({
    api_key: z.string(),
    group_id: z
      .string()
      .regex(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/)
      .exactOptional(),
  }),
  response: z.object({ photos: z.array(PhotoSchema).exactOptional() }),
})

export const getRestMethodFlickrPeopleGetInfoHandler = defineHandler({
  query: z.object({
    api_key: z.string(),
    user_id: z
      .string()
      .regex(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/)
      .exactOptional(),
  }),
  response: z.object({ person: PersonSchema.exactOptional(), stat: StatSchema.exactOptional() }),
})

export const getRestMethodFlickrPeopleGetPhotosHandler = defineHandler({
  query: z.object({
    api_key: z.string(),
    user_id: z.string(),
    safe_search: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    min_upload_date: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    max_upload_date: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    min_taken_date: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    max_taken_date: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    content_type: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    privacy_filter: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
  }),
  response: z.object({
    page: z.number().exactOptional(),
    pages: z.number().exactOptional(),
    perpage: z.number().exactOptional(),
    photos: z.array(PhotoSchema).exactOptional(),
    total: z.number().exactOptional(),
  }),
})

export const getRestMethodFlickrPhotolistGetContextHandler = defineHandler({
  query: z.object({
    api_key: z.string(),
    photo_id: z.string().regex(/^[0-9]+$/),
    photolist_id: z.string(),
  }),
  response: z.object({
    count: z.object({ _content: z.string().exactOptional() }).exactOptional(),
    nextphoto: ContextPhotoSchema.exactOptional(),
    prevphoto: ContextPhotoSchema.exactOptional(),
    stat: StatSchema.exactOptional(),
  }),
})

export const getRestMethodFlickrPhotosGetContextHandler = defineHandler({
  query: z.object({ api_key: z.string(), photo_id: z.string().regex(/^[0-9]+$/) }),
  response: z.object({
    count: z.object({ _content: z.string().exactOptional() }).exactOptional(),
    nextphoto: ContextPhotoSchema.exactOptional(),
    prevphoto: ContextPhotoSchema.exactOptional(),
    stat: StatSchema.exactOptional(),
  }),
})

export const getRestMethodFlickrPhotosGetExifHandler = defineHandler({
  query: z.object({
    api_key: z.string(),
    photo_id: z.string().regex(/^[0-9]+$/),
    secret: z.string().exactOptional(),
  }),
  response: z.object({
    photo: z
      .object({
        camera: z.string().exactOptional(),
        exif: z
          .array(
            z.object({
              label: z.string().exactOptional(),
              raw: z.object({ _content: z.string().exactOptional() }).exactOptional(),
              tag: z.string().exactOptional(),
              tagspace: z.string().exactOptional(),
              tagspaceid: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        farm: z.string().exactOptional(),
        id: z.string().exactOptional(),
        secret: z.string().exactOptional(),
        server: z.string().exactOptional(),
      })
      .exactOptional(),
    stat: StatSchema.exactOptional(),
  }),
})

export const getRestMethodFlickrPhotosGetInfoHandler = defineHandler({
  query: z.object({ api_key: z.string(), photo_id: z.string().regex(/^[0-9]+$/) }),
  response: z.object({ photo: PhotoSchema.exactOptional(), stat: StatSchema.exactOptional() }),
})

export const getRestMethodFlickrPhotosGetSizesHandler = defineHandler({
  query: z.object({ api_key: z.string(), photo_id: z.string().regex(/^[0-9]+$/) }),
  response: z.object({
    sizes: z
      .object({
        canblog: z.number().exactOptional(),
        candownload: z.number().exactOptional(),
        canprint: z.number().exactOptional(),
        sizes: z.array(SizeSchema).exactOptional(),
      })
      .exactOptional(),
    stat: StatSchema.exactOptional(),
  }),
})

export const getRestMethodFlickrPhotosLicensesGetInfoHandler = defineHandler({
  query: z.object({ api_key: z.string() }),
  response: z.object({
    licenses: z
      .object({
        license: z
          .array(
            z.object({
              id: z.int().exactOptional(),
              name: z.string().exactOptional(),
              url: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
    stat: StatSchema.exactOptional(),
  }),
})

export const getRestMethodFlickrPhotosSearchHandler = defineHandler({
  query: z.object({
    api_key: z.string(),
    text: z.string().exactOptional(),
    tags: z.string().exactOptional(),
    user_id: z.string().exactOptional(),
    min_upload_date: z.string().exactOptional(),
    max_upload_date: z.string().exactOptional(),
    min_taken_date: z.string().exactOptional(),
    max_taken_date: z.string().exactOptional(),
    license: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    privacy_filter: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    bbox: z.string().exactOptional(),
    accuracy: z.string().exactOptional(),
    safe_search: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    content_type: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    machine_tags: z.string().exactOptional(),
    machine_tag_mode: z.string().exactOptional(),
    group_id: z.string().exactOptional(),
    contacts: z.string().exactOptional(),
    woe_id: z.string().exactOptional(),
    place_id: z.string().exactOptional(),
    media: z.string().exactOptional(),
    has_geo: z.string().exactOptional(),
    geo_context: z.string().exactOptional(),
    lat: z.string().exactOptional(),
    lon: z.string().exactOptional(),
    radius: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    radius_units: z.string().exactOptional(),
    is_commons: z.stringbool().exactOptional(),
    in_gallery: z.stringbool().exactOptional(),
    is_getty: z.stringbool().exactOptional(),
    per_page: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
  }),
  response: z.object({
    page: z.number().exactOptional(),
    pages: z.number().exactOptional(),
    perpage: z.number().exactOptional(),
    photos: z.array(PhotoSchema).exactOptional(),
    total: z.number().exactOptional(),
  }),
})

export const getRestMethodFlickrPhotosetsGetContextHandler = defineHandler({
  query: z.object({
    api_key: z.string(),
    photo_id: z.string().regex(/^[0-9]+$/),
    photoset_id: z
      .string()
      .regex(/^[0-9]+$/)
      .exactOptional(),
  }),
  response: z.object({
    count: z.object({ _content: z.string().exactOptional() }).exactOptional(),
    nextphoto: ContextPhotoSchema.exactOptional(),
    prevphoto: ContextPhotoSchema.exactOptional(),
    stat: StatSchema.exactOptional(),
  }),
})

export const getRestMethodFlickrPhotosetsGetListHandler = defineHandler({
  query: z.object({
    api_key: z.string(),
    user_id: z.string(),
    page: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
  }),
  response: z.object({
    page: z.number().exactOptional(),
    pages: z.number().exactOptional(),
    perpage: z.number().exactOptional(),
    photosets: z.array(AlbumSchema).exactOptional(),
    total: z.number().exactOptional(),
  }),
})

export const getRestMethodFlickrPhotosetsGetPhotosHandler = defineHandler({
  query: z.object({ api_key: z.string(), photoset_id: z.string().regex(/^[0-9]+$/) }),
  response: z.object({ photoset: z.array(PhotoSchema).exactOptional() }),
})

export const getRestMethodFlickrTestEchoHandler = defineHandler({
  query: z.object({ api_key: z.string(), echo: z.string().exactOptional() }),
  response: z.object({ echo: z.object({ _content: z.string().exactOptional() }).exactOptional() }),
})

export const postUploadHandler = defineHandler({
  form: z.object({
    api_key: z.string(),
    content_type: z.enum(['1', '2', '3']).exactOptional(),
    description: z.string().exactOptional(),
    hidden: z.enum(['1', '2']).exactOptional(),
    is_family: z.enum(['0', '1']).exactOptional(),
    is_friend: z.enum(['0', '1']).exactOptional(),
    is_public: z.enum(['0', '1']).exactOptional(),
    photo: z.file(),
    safety_level: z.enum(['1', '2', '3']).exactOptional(),
    tags: z.string().exactOptional(),
    title: z.string().exactOptional(),
  }),
  response: z.object({}),
})
