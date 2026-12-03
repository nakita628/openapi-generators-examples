import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AlbumSchema = v.partial(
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
)

export type Album = v.InferOutput<typeof AlbumSchema>

export const ContextPhotoSchema = v.partial(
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
)

export type ContextPhoto = v.InferOutput<typeof ContextPhotoSchema>

export const ContextPhotosSchema = v.partial(v.object({ photos: v.array(ContextPhotoSchema) }))

export type ContextPhotos = v.InferOutput<typeof ContextPhotosSchema>

export const CoverSchema = v.partial(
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
)

export type Cover = v.InferOutput<typeof CoverSchema>

export const PhotoURLsSchema = v.partial(
  v.object({ h: v.string(), l: v.string(), s: v.string(), t: v.string() }),
)

export type PhotoURLs = v.InferOutput<typeof PhotoURLsSchema>

export const GroupSchema = v.partial(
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
      v.object({ count: v.pipe(v.number(), v.integer()), mode: v.string(), remaining: v.string() }),
    ),
    topic_count: v.partial(v.object({ _content: v.string() })),
  }),
)

export type Group = v.InferOutput<typeof GroupSchema>

export const NoteSchema = v.partial(v.object({ description: v.string() }))

export type Note = v.InferOutput<typeof NoteSchema>

export const OwnerSchema = v.partial(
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
)

export type Owner = v.InferOutput<typeof OwnerSchema>

export const PersonSchema = v.partial(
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
)

export type Person = v.InferOutput<typeof PersonSchema>

export const TagSchema = v.partial(
  v.object({
    _content: v.string(),
    author: v.string(),
    authorname: v.string(),
    id: v.string(),
    machine_tag: v.boolean(),
    raw: v.string(),
  }),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const URLSchema = v.partial(v.object({ _content: v.string(), type: v.string() }))

export type URL = v.InferOutput<typeof URLSchema>

export const PhotoSchema = v.partial(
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
)

export type Photo = v.InferOutput<typeof PhotoSchema>

export const SizeSchema = v.partial(
  v.object({
    height: v.number(),
    label: v.string(),
    media: v.string(),
    source: v.string(),
    url: v.string(),
    width: v.number(),
  }),
)

export type Size = v.InferOutput<typeof SizeSchema>

export const StatSchema = v.string()

export type Stat = v.InferOutput<typeof StatSchema>

export const TopicSchema = v.partial(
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
)

export type Topic = v.InferOutput<typeof TopicSchema>

export const TopicReplySchema = v.partial(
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
)

export type TopicReply = v.InferOutput<typeof TopicReplySchema>

export const getOauthAccessTokenHandler = defineHandler({
  query: v.object({
    oauth_consumer_key: v.string(),
    oauth_nonce: v.string(),
    oauth_timestamp: v.pipe(v.string(), v.regex(/^[0-9]+$/)),
    oauth_signature_method: v.string(),
    oauth_version: v.string(),
    oauth_signature: v.string(),
    oauth_verifier: v.string(),
    oauth_token: v.string(),
  }),
  response: v.string(),
})

export const getOauthRequestTokenHandler = defineHandler({
  query: v.object({
    oauth_consumer_key: v.string(),
    oauth_nonce: v.string(),
    oauth_timestamp: v.pipe(v.string(), v.regex(/^[0-9]+$/)),
    oauth_signature_method: v.string(),
    oauth_version: v.string(),
    oauth_signature: v.string(),
    oauth_callback: v.pipe(v.string(), v.regex(/^http.*$/)),
  }),
  response: v.string(),
})

export const getRestMethodFlickrFavoritesGetContextHandler = defineHandler({
  query: v.object({
    api_key: v.string(),
    photo_id: v.pipe(v.string(), v.regex(/^[0-9]+$/)),
    user_id: v.optional(v.pipe(v.string(), v.regex(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/))),
  }),
  response: v.partial(
    v.object({
      count: v.partial(v.object({ _content: v.string() })),
      nextphoto: ContextPhotoSchema,
      prevphoto: ContextPhotoSchema,
      stat: StatSchema,
    }),
  ),
})

export const getRestMethodFlickrFavoritesGetListHandler = defineHandler({
  query: v.object({
    api_key: v.string(),
    user_id: v.string(),
    min_fave_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    max_fave_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    per_page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
  }),
  response: v.partial(
    v.object({
      page: v.number(),
      pages: v.number(),
      perpage: v.number(),
      photos: v.array(PhotoSchema),
      total: v.number(),
    }),
  ),
})

export const getRestMethodFlickrGalleriesGetPhotosHandler = defineHandler({
  query: v.object({ api_key: v.string(), gallery_id: v.string() }),
  response: v.partial(v.object({ photos: v.array(PhotoSchema) })),
})

export const getRestMethodFlickrGroupsDiscussRepliesGetInfoHandler = defineHandler({
  query: v.object({
    api_key: v.string(),
    group_id: v.optional(v.pipe(v.string(), v.regex(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/))),
    topic_id: v.pipe(v.string(), v.regex(/^[0-9]+$/)),
    reply_id: v.pipe(v.string(), v.regex(/^[0-9]+$/)),
  }),
  response: v.partial(v.object({ reply: TopicReplySchema, stat: StatSchema })),
})

export const getRestMethodFlickrGroupsDiscussTopicsGetInfoHandler = defineHandler({
  query: v.object({
    api_key: v.string(),
    group_id: v.optional(v.pipe(v.string(), v.regex(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/))),
    topic_id: v.pipe(v.string(), v.regex(/^[0-9]+$/)),
  }),
  response: v.partial(v.object({ stat: StatSchema, topic: TopicSchema })),
})

export const getRestMethodFlickrGroupsDiscussTopicsGetListHandler = defineHandler({
  query: v.object({
    api_key: v.string(),
    group_id: v.optional(v.pipe(v.string(), v.regex(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/))),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    per_page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
  }),
  response: v.partial(
    v.object({
      iconfarm: v.number(),
      iconserver: v.number(),
      ispoolmoderated: v.boolean(),
      lang: v.string(),
      members: v.number(),
      name: v.string(),
      page: v.number(),
      pages: v.number(),
      per_page: v.number(),
      privacy: v.number(),
      topics: v.array(TopicSchema),
      total: v.number(),
    }),
  ),
})

export const getRestMethodFlickrGroupsGetInfoHandler = defineHandler({
  query: v.object({
    api_key: v.string(),
    group_id: v.optional(v.pipe(v.string(), v.regex(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/))),
    group_path_alias: v.optional(v.string()),
    lang: v.optional(v.string()),
  }),
  response: v.partial(v.object({ group: GroupSchema, stat: StatSchema })),
})

export const getRestMethodFlickrGroupsPoolsGetContextHandler = defineHandler({
  query: v.object({
    api_key: v.string(),
    photo_id: v.pipe(v.string(), v.regex(/^[0-9]+$/)),
    group_id: v.optional(v.pipe(v.string(), v.regex(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/))),
  }),
  response: v.partial(
    v.object({
      count: v.partial(v.object({ _content: v.string() })),
      nextphoto: ContextPhotoSchema,
      prevphoto: ContextPhotoSchema,
      stat: StatSchema,
    }),
  ),
})

export const getRestMethodFlickrGroupsPoolsGetPhotosHandler = defineHandler({
  query: v.object({
    api_key: v.string(),
    group_id: v.optional(v.pipe(v.string(), v.regex(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/))),
  }),
  response: v.partial(v.object({ photos: v.array(PhotoSchema) })),
})

export const getRestMethodFlickrPeopleGetInfoHandler = defineHandler({
  query: v.object({
    api_key: v.string(),
    user_id: v.optional(v.pipe(v.string(), v.regex(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/))),
  }),
  response: v.partial(v.object({ person: PersonSchema, stat: StatSchema })),
})

export const getRestMethodFlickrPeopleGetPhotosHandler = defineHandler({
  query: v.object({
    api_key: v.string(),
    user_id: v.string(),
    safe_search: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    min_upload_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    max_upload_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    min_taken_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    max_taken_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    content_type: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    privacy_filter: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    per_page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
  }),
  response: v.partial(
    v.object({
      page: v.number(),
      pages: v.number(),
      perpage: v.number(),
      photos: v.array(PhotoSchema),
      total: v.number(),
    }),
  ),
})

export const getRestMethodFlickrPhotolistGetContextHandler = defineHandler({
  query: v.object({
    api_key: v.string(),
    photo_id: v.pipe(v.string(), v.regex(/^[0-9]+$/)),
    photolist_id: v.string(),
  }),
  response: v.partial(
    v.object({
      count: v.partial(v.object({ _content: v.string() })),
      nextphoto: ContextPhotoSchema,
      prevphoto: ContextPhotoSchema,
      stat: StatSchema,
    }),
  ),
})

export const getRestMethodFlickrPhotosGetContextHandler = defineHandler({
  query: v.object({ api_key: v.string(), photo_id: v.pipe(v.string(), v.regex(/^[0-9]+$/)) }),
  response: v.partial(
    v.object({
      count: v.partial(v.object({ _content: v.string() })),
      nextphoto: ContextPhotoSchema,
      prevphoto: ContextPhotoSchema,
      stat: StatSchema,
    }),
  ),
})

export const getRestMethodFlickrPhotosGetExifHandler = defineHandler({
  query: v.object({
    api_key: v.string(),
    photo_id: v.pipe(v.string(), v.regex(/^[0-9]+$/)),
    secret: v.optional(v.string()),
  }),
  response: v.partial(
    v.object({
      photo: v.partial(
        v.object({
          camera: v.string(),
          exif: v.array(
            v.partial(
              v.object({
                label: v.string(),
                raw: v.partial(v.object({ _content: v.string() })),
                tag: v.string(),
                tagspace: v.string(),
                tagspaceid: v.string(),
              }),
            ),
          ),
          farm: v.string(),
          id: v.string(),
          secret: v.string(),
          server: v.string(),
        }),
      ),
      stat: StatSchema,
    }),
  ),
})

export const getRestMethodFlickrPhotosGetInfoHandler = defineHandler({
  query: v.object({ api_key: v.string(), photo_id: v.pipe(v.string(), v.regex(/^[0-9]+$/)) }),
  response: v.partial(v.object({ photo: PhotoSchema, stat: StatSchema })),
})

export const getRestMethodFlickrPhotosGetSizesHandler = defineHandler({
  query: v.object({ api_key: v.string(), photo_id: v.pipe(v.string(), v.regex(/^[0-9]+$/)) }),
  response: v.partial(
    v.object({
      sizes: v.partial(
        v.object({
          canblog: v.number(),
          candownload: v.number(),
          canprint: v.number(),
          sizes: v.array(SizeSchema),
        }),
      ),
      stat: StatSchema,
    }),
  ),
})

export const getRestMethodFlickrPhotosLicensesGetInfoHandler = defineHandler({
  query: v.object({ api_key: v.string() }),
  response: v.partial(
    v.object({
      licenses: v.partial(
        v.object({
          license: v.array(
            v.partial(
              v.object({ id: v.pipe(v.number(), v.integer()), name: v.string(), url: v.string() }),
            ),
          ),
        }),
      ),
      stat: StatSchema,
    }),
  ),
})

export const getRestMethodFlickrPhotosSearchHandler = defineHandler({
  query: v.object({
    api_key: v.string(),
    text: v.optional(v.string()),
    tags: v.optional(v.string()),
    user_id: v.optional(v.string()),
    min_upload_date: v.optional(v.string()),
    max_upload_date: v.optional(v.string()),
    min_taken_date: v.optional(v.string()),
    max_taken_date: v.optional(v.string()),
    license: v.optional(v.string()),
    sort: v.optional(v.string()),
    privacy_filter: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    bbox: v.optional(v.string()),
    accuracy: v.optional(v.string()),
    safe_search: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    content_type: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    machine_tags: v.optional(v.string()),
    machine_tag_mode: v.optional(v.string()),
    group_id: v.optional(v.string()),
    contacts: v.optional(v.string()),
    woe_id: v.optional(v.string()),
    place_id: v.optional(v.string()),
    media: v.optional(v.string()),
    has_geo: v.optional(v.string()),
    geo_context: v.optional(v.string()),
    lat: v.optional(v.string()),
    lon: v.optional(v.string()),
    radius: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    radius_units: v.optional(v.string()),
    is_commons: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    in_gallery: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    is_getty: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    per_page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
  }),
  response: v.partial(
    v.object({
      page: v.number(),
      pages: v.number(),
      perpage: v.number(),
      photos: v.array(PhotoSchema),
      total: v.number(),
    }),
  ),
})

export const getRestMethodFlickrPhotosetsGetContextHandler = defineHandler({
  query: v.object({
    api_key: v.string(),
    photo_id: v.pipe(v.string(), v.regex(/^[0-9]+$/)),
    photoset_id: v.optional(v.pipe(v.string(), v.regex(/^[0-9]+$/))),
  }),
  response: v.partial(
    v.object({
      count: v.partial(v.object({ _content: v.string() })),
      nextphoto: ContextPhotoSchema,
      prevphoto: ContextPhotoSchema,
      stat: StatSchema,
    }),
  ),
})

export const getRestMethodFlickrPhotosetsGetListHandler = defineHandler({
  query: v.object({
    api_key: v.string(),
    user_id: v.string(),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    per_page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
  }),
  response: v.partial(
    v.object({
      page: v.number(),
      pages: v.number(),
      perpage: v.number(),
      photosets: v.array(AlbumSchema),
      total: v.number(),
    }),
  ),
})

export const getRestMethodFlickrPhotosetsGetPhotosHandler = defineHandler({
  query: v.object({ api_key: v.string(), photoset_id: v.pipe(v.string(), v.regex(/^[0-9]+$/)) }),
  response: v.partial(v.object({ photoset: v.array(PhotoSchema) })),
})

export const getRestMethodFlickrTestEchoHandler = defineHandler({
  query: v.object({ api_key: v.string(), echo: v.optional(v.string()) }),
  response: v.partial(v.object({ echo: v.partial(v.object({ _content: v.string() })) })),
})

export const postUploadHandler = defineHandler({
  form: v.object({
    api_key: v.string(),
    content_type: v.optional(v.picklist(['1', '2', '3'])),
    description: v.optional(v.string()),
    hidden: v.optional(v.picklist(['1', '2'])),
    is_family: v.optional(v.picklist(['0', '1'])),
    is_friend: v.optional(v.picklist(['0', '1'])),
    is_public: v.optional(v.picklist(['0', '1'])),
    photo: v.file(),
    safety_level: v.optional(v.picklist(['1', '2', '3'])),
    tags: v.optional(v.string()),
    title: v.optional(v.string()),
  }),
  response: v.object({}),
})
