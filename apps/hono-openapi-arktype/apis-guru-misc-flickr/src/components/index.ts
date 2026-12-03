import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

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
}).configure({ ref: 'Album' })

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
}).configure({ ref: 'ContextPhoto' })

export type ContextPhoto = typeof ContextPhotoSchema.infer

export const ContextPhotosSchema = type({ 'photos?': type(ContextPhotoSchema).array() }).configure({
  ref: 'ContextPhotos',
})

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
}).configure({ ref: 'Cover' })

export type Cover = typeof CoverSchema.infer

export const PhotoURLsSchema = type({
  'h?': 'string',
  'l?': 'string',
  's?': 'string',
  't?': 'string',
}).configure({ ref: 'PhotoURLs' })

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
}).configure({ ref: 'Group' })

export type Group = typeof GroupSchema.infer

export const NoteSchema = type({ 'description?': 'string' }).configure({ ref: 'Note' })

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
}).configure({ ref: 'Owner' })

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
}).configure({ ref: 'Person' })

export type Person = typeof PersonSchema.infer

export const TagSchema = type({
  '_content?': 'string',
  'author?': 'string',
  'authorname?': 'string',
  'id?': 'string',
  'machine_tag?': 'boolean',
  'raw?': 'string',
}).configure({ ref: 'Tag' })

export type Tag = typeof TagSchema.infer

export const URLSchema = type({ '_content?': 'string', 'type?': 'string' }).configure({
  ref: 'URL',
})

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
}).configure({ ref: 'Photo' })

export type Photo = typeof PhotoSchema.infer

export const SizeSchema = type({
  'height?': 'number',
  'label?': 'string',
  'media?': 'string',
  'source?': 'string',
  'url?': 'string',
  'width?': 'number',
}).configure({ ref: 'Size' })

export type Size = typeof SizeSchema.infer

export const StatSchema = type('string').configure({ ref: 'Stat' })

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
}).configure({ ref: 'Topic' })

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
}).configure({ ref: 'TopicReply' })

export type TopicReply = typeof TopicReplySchema.infer
