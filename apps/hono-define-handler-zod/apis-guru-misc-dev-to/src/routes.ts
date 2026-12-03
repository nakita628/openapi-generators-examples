import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ArticleSchema = z
  .object({
    article: z
      .object({
        body_markdown: z.string().exactOptional(),
        canonical_url: z.string().nullable().exactOptional(),
        description: z.string().exactOptional(),
        main_image: z.string().nullable().exactOptional(),
        organization_id: z.int().nullable().exactOptional(),
        published: z.boolean().default(false).exactOptional(),
        series: z.string().nullable().exactOptional(),
        tags: z.string().exactOptional(),
        title: z.string().exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ description: 'Representation of an Article to be created/updated' })

export type Article = z.infer<typeof ArticleSchema>

export const ArticleFlareTagSchema = z
  .object({
    bg_color_hex: z
      .string()
      .nullable()
      .meta({ description: 'Background color (hexadecimal)' })
      .exactOptional(),
    name: z.string().exactOptional(),
    text_color_hex: z
      .string()
      .nullable()
      .meta({ description: 'Text color (hexadecimal)' })
      .exactOptional(),
  })
  .meta({ description: 'Flare tag of the article' })

export type ArticleFlareTag = z.infer<typeof ArticleFlareTagSchema>

export const SharedOrganizationSchema = z
  .object({
    name: z.string().exactOptional(),
    profile_image: z.url().meta({ description: 'Profile image (640x640)' }).exactOptional(),
    profile_image_90: z.url().meta({ description: 'Profile image (90x90)' }).exactOptional(),
    slug: z.string().exactOptional(),
    username: z.string().exactOptional(),
  })
  .meta({ description: 'The organization the resource belongs to' })

export type SharedOrganization = z.infer<typeof SharedOrganizationSchema>

export const SharedUserSchema = z
  .object({
    github_username: z.string().nullable().exactOptional(),
    name: z.string().exactOptional(),
    profile_image: z.string().meta({ description: 'Profile image (640x640)' }).exactOptional(),
    profile_image_90: z.string().meta({ description: 'Profile image (90x90)' }).exactOptional(),
    twitter_username: z.string().nullable().exactOptional(),
    username: z.string().exactOptional(),
    website_url: z.url().nullable().exactOptional(),
  })
  .meta({ description: 'The resource creator' })

export type SharedUser = z.infer<typeof SharedUserSchema>

export const ArticleIndexSchema = z
  .looseObject({
    canonical_url: z.url(),
    cover_image: z.url().nullable(),
    created_at: z.iso.datetime({ offset: true }),
    crossposted_at: z.iso.datetime({ offset: true }).nullable(),
    description: z.string(),
    edited_at: z.iso.datetime({ offset: true }).nullable(),
    flare_tag: ArticleFlareTagSchema.exactOptional(),
    id: z.int32(),
    last_comment_at: z.iso.datetime({ offset: true }),
    organization: SharedOrganizationSchema.exactOptional(),
    path: z.string(),
    positive_reactions_count: z.int32(),
    public_reactions_count: z.int32(),
    published_at: z.iso.datetime({ offset: true }),
    published_timestamp: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Crossposting or published date time' }),
    readable_publish_date: z.string(),
    reading_time_minutes: z.int32().meta({ description: 'Reading time, in minutes' }),
    slug: z.string(),
    social_image: z.url(),
    tag_list: z.array(z.string()),
    tags: z.string(),
    title: z.string(),
    type_of: z.string(),
    url: z.url(),
    user: SharedUserSchema,
  })
  .refine((val) => ['comments_count'].every((key) => key in val))
  .meta({ description: 'Representation of an article or post returned in a list' })

export type ArticleIndex = z.infer<typeof ArticleIndexSchema>

export const CommentSchema = z
  .object({
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    id_code: z.string().exactOptional(),
    image_url: z.url().meta({ description: 'Podcast image url' }).exactOptional(),
    type_of: z.string().exactOptional(),
  })
  .meta({ description: 'A Comment on an Article or Podcast Episode' })

export type Comment = z.infer<typeof CommentSchema>

export const FollowedTagSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Tag id' }),
    name: z.string(),
    points: z.float32(),
  })
  .meta({ description: 'Representation of a followed tag' })

export type FollowedTag = z.infer<typeof FollowedTagSchema>

export const OrganizationSchema = z
  .object({
    github_username: z.string().exactOptional(),
    joined_at: z.string().exactOptional(),
    location: z.string().exactOptional(),
    name: z.string().exactOptional(),
    story: z.string().nullable().exactOptional(),
    summary: z.string().exactOptional(),
    tag_line: z.string().nullable().exactOptional(),
    tech_stack: z.string().exactOptional(),
    twitter_username: z.string().exactOptional(),
    type_of: z.string().exactOptional(),
    url: z.string().exactOptional(),
    username: z.string().exactOptional(),
  })
  .meta({ description: 'Representation of an Organization' })

export type Organization = z.infer<typeof OrganizationSchema>

export const PageSchema = z
  .object({
    body_json: z
      .string()
      .nullable()
      .meta({ description: 'For JSON pages, the JSON body' })
      .exactOptional(),
    body_markdown: z
      .string()
      .nullable()
      .meta({ description: 'The text (in markdown) of the ad (required)' })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'For internal use, helps similar pages from one another' }),
    is_top_level_path: z
      .boolean()
      .meta({
        description:
          "If true, the page is available at '/{slug}' instead of '/page/{slug}', use with caution",
      })
      .exactOptional(),
    slug: z
      .string()
      .meta({ description: 'Used to link to this page in URLs, must be unique and URL-safe' }),
    social_image: z.object({}).nullable().exactOptional(),
    template: z
      .enum(['contained', 'full_within_layout', 'nav_bar_included', 'json'])
      .default('contained')
      .meta({ description: 'Controls what kind of layout the page is rendered in' }),
    title: z.string().meta({ description: 'Title of the page' }),
  })
  .meta({ description: 'Representation of a page object' })

export type Page = z.infer<typeof PageSchema>

export const SharedPodcastSchema = z
  .object({
    image_url: z.url().meta({ description: 'Podcast image url' }).exactOptional(),
    slug: z.string().exactOptional(),
    title: z.string().exactOptional(),
  })
  .meta({ description: 'The podcast that the resource belongs to' })

export type SharedPodcast = z.infer<typeof SharedPodcastSchema>

export const PodcastEpisodeIndexSchema = z
  .object({
    class_name: z.string(),
    id: z.int32(),
    image_url: z.url().meta({ description: 'Podcast episode image url or podcast image url' }),
    path: z.string(),
    podcast: SharedPodcastSchema,
    title: z.string(),
    type_of: z.string(),
  })
  .meta({ description: 'Representation of a podcast episode returned in a list' })

export type PodcastEpisodeIndex = z.infer<typeof PodcastEpisodeIndexSchema>

export const ProfileImageSchema = z
  .object({
    image_of: z
      .string()
      .meta({
        description: 'Determines the type of the profile image owner (user or organization)',
      })
      .exactOptional(),
    profile_image: z.string().meta({ description: 'Profile image (640x640)' }).exactOptional(),
    profile_image_90: z.string().meta({ description: 'Profile image (90x90)' }).exactOptional(),
    type_of: z.string().meta({ description: 'Return profile_image' }).exactOptional(),
  })
  .meta({ description: 'A profile image object' })

export type ProfileImage = z.infer<typeof ProfileImageSchema>

export const TagSchema = z
  .object({
    bg_color_hex: z.string().nullable().exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Tag id' })
      .exactOptional(),
    name: z.string().exactOptional(),
    text_color_hex: z.string().nullable().exactOptional(),
  })
  .meta({ description: 'Representation of a tag' })

export type Tag = z.infer<typeof TagSchema>

export const UserSchema = z
  .object({
    github_username: z.string().exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    joined_at: z.string().exactOptional(),
    location: z.string().nullable().exactOptional(),
    name: z.string().exactOptional(),
    profile_image: z.string().exactOptional(),
    summary: z.string().nullable().exactOptional(),
    twitter_username: z.string().exactOptional(),
    type_of: z.string().exactOptional(),
    username: z.string().exactOptional(),
    website_url: z.string().nullable().exactOptional(),
  })
  .meta({ description: 'The representation of a user' })

export type User = z.infer<typeof UserSchema>

export const UserInviteParamSchema = z
  .object({ email: z.string().exactOptional(), name: z.string().nullable().exactOptional() })
  .meta({ description: 'User invite parameters' })

export type UserInviteParam = z.infer<typeof UserInviteParamSchema>

export const VideoArticleSchema = z
  .object({
    cloudinary_video_url: z.string().exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    path: z.string().exactOptional(),
    title: z.string().exactOptional(),
    type_of: z.string().exactOptional(),
    user: z
      .object({ name: z.string().exactOptional() })
      .meta({ description: 'Author of the article' })
      .exactOptional(),
    user_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    video_duration_in_minutes: z.string().exactOptional(),
    video_source_url: z.string().exactOptional(),
  })
  .meta({ description: 'Representation of an Article with video' })

export type VideoArticle = z.infer<typeof VideoArticleSchema>

export const ListingCategoryParamParamsSchema = z.string()
export const PageParamParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.int32().min(1),
  )
  .default(1)
export const PerPageParam10to1000ParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.int32().min(1).max(1000),
  )
  .default(10)
export const PerPageParam24to1000ParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.int32().min(1).max(1000),
  )
  .default(24)
export const PerPageParam30to100ParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.int32().min(1).max(100),
  )
  .default(30)
export const PerPageParam30to1000ParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.int32().min(1).max(1000),
  )
  .default(30)
export const PerPageParam80to1000ParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.int32().min(1).max(1000),
  )
  .default(80)

export const ApiKeySecurityScheme = {
  description:
    'API Key authentication.\n\nAuthentication for some endpoints, like write operations on the\nArticles API require a DEV API key.\n\nAll authenticated endpoints are CORS disabled, the API key is intended for non-browser scripts.\n\n### Getting an API key\n\nTo obtain one, please follow these steps:\n\n  - visit https://dev.to/settings/extensions\n  - in the "DEV API Keys" section create a new key by adding a\n    description and clicking on "Generate API Key"\n\n    ![obtain a DEV API Key](https://user-images.githubusercontent.com/37842/172718105-bd93664e-76e0-477d-99c4-265dda0b06c5.png)\n\n  - You\'ll see the newly generated key in the same view\n    ![generated DEV API Key](https://user-images.githubusercontent.com/37842/172718151-e7fe26a0-9937-42e8-96c6-333acdab9e49.png)',
  in: 'header',
  name: 'api-key',
  type: 'apiKey',
}

export const postApiAdminUsersHandler = defineHandler({ json: UserInviteParamSchema })

export const getApiArticlesHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(1000),
      )
      .default(30)
      .exactOptional(),
    tag: z.string().exactOptional(),
    tags: z.string().exactOptional(),
    tags_exclude: z.string().exactOptional(),
    username: z.string().exactOptional(),
    state: z.enum(['fresh', 'rising', 'all']).exactOptional(),
    top: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1),
      )
      .exactOptional(),
    collection_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: z.array(ArticleIndexSchema),
})

export const postApiArticlesHandler = defineHandler({ json: ArticleSchema })

export const getApiArticlesLatestHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(1000),
      )
      .default(30)
      .exactOptional(),
  }),
  response: z.array(ArticleIndexSchema),
})

export const getApiArticlesMeHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(1000),
      )
      .default(30)
      .exactOptional(),
  }),
  response: z.array(ArticleIndexSchema),
})

export const getApiArticlesMeAllHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(1000),
      )
      .default(30)
      .exactOptional(),
  }),
  response: z.array(ArticleIndexSchema),
})

export const getApiArticlesMePublishedHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(1000),
      )
      .default(30)
      .exactOptional(),
  }),
  response: z.array(ArticleIndexSchema),
})

export const getApiArticlesMeUnpublishedHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(1000),
      )
      .default(30)
      .exactOptional(),
  }),
  response: z.array(ArticleIndexSchema),
})

export const getApiArticlesIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({}),
})

export const putApiArticlesIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(1),
    ),
  }),
  json: ArticleSchema,
})

export const putApiArticlesIdUnpublishHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(1),
    ),
  }),
  query: z.object({ note: z.string().exactOptional() }),
})

export const getApiArticlesUsernameSlugHandler = defineHandler({
  param: z.object({ username: z.string(), slug: z.string() }),
  response: z.object({}),
})

export const getApiCommentsHandler = defineHandler({
  query: z.object({ a_id: z.string().exactOptional(), p_id: z.string().exactOptional() }),
  response: z.array(CommentSchema),
})

export const getApiCommentsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getApiDisplayAdsHandler = defineHandler({})

export const postApiDisplayAdsHandler = defineHandler({
  json: z.object({
    approved: z
      .boolean()
      .meta({ description: 'Ad must be both published and approved to be in rotation' })
      .exactOptional(),
    body_markdown: z.string().meta({ description: 'The text (in markdown) of the ad (required)' }),
    creator_id: z
      .int()
      .meta({ description: 'Identifies the user who created the ad.' })
      .exactOptional(),
    display_to: z
      .enum(['all', 'logged_in', 'logged_out'])
      .default('all')
      .meta({ description: 'Potentially limits visitors to whom the ad is visible' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'For internal use, helps distinguish ads from one another' }),
    organization_id: z
      .int()
      .meta({ description: 'Identifies the organization to which the ad belongs' })
      .exactOptional(),
    placement_area: z
      .enum(['sidebar_left', 'sidebar_left_2', 'sidebar_right', 'post_sidebar', 'post_comments'])
      .meta({ description: 'Identifies which area of site layout the ad can appear in' }),
    published: z
      .boolean()
      .meta({ description: 'Ad must be both published and approved to be in rotation' })
      .exactOptional(),
    tag_list: z
      .string()
      .meta({ description: 'Tags on which this ad can be displayed (blank is all/any tags)' })
      .exactOptional(),
    type_of: z
      .enum(['in_house', 'community', 'external'])
      .default('in_house')
      .meta({
        description:
          "Types of the billboards:\nin_house (created by admins),\ncommunity (created by an entity, appears on entity's content),\nexternal ( created by an entity, or a non-entity, can appear everywhere)\n",
      })
      .exactOptional(),
  }),
})

export const getApiDisplayAdsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(1),
    ),
  }),
})

export const putApiDisplayAdsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(1),
    ),
  }),
  json: z.object({
    approved: z
      .boolean()
      .meta({ description: 'Ad must be both published and approved to be in rotation' })
      .exactOptional(),
    body_markdown: z.string().meta({ description: 'The text (in markdown) of the ad (required)' }),
    creator_id: z
      .int()
      .meta({ description: 'Identifies the user who created the ad.' })
      .exactOptional(),
    display_to: z
      .enum(['all', 'logged_in', 'logged_out'])
      .default('all')
      .meta({ description: 'Potentially limits visitors to whom the ad is visible' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'For internal use, helps distinguish ads from one another' }),
    organization_id: z
      .int()
      .meta({
        description:
          "Identifies the organization to which the ad belongs, required for 'community' type ads",
      })
      .exactOptional(),
    placement_area: z
      .enum(['sidebar_left', 'sidebar_left_2', 'sidebar_right', 'post_sidebar', 'post_comments'])
      .meta({ description: 'Identifies which area of site layout the ad can appear in' }),
    published: z
      .boolean()
      .meta({ description: 'Ad must be both published and approved to be in rotation' })
      .exactOptional(),
    tag_list: z
      .string()
      .meta({ description: 'Tags on which this ad can be displayed (blank is all/any tags)' })
      .exactOptional(),
  }),
})

export const putApiDisplayAdsIdUnpublishHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(1),
    ),
  }),
})

export const getApiFollowersUsersHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(1000),
      )
      .default(30)
      .exactOptional(),
    sort: z.string().exactOptional(),
  }),
  response: z.array(
    z
      .object({
        id: z.int32().exactOptional(),
        name: z.string().meta({ description: "The follower's name" }).exactOptional(),
        path: z.string().meta({ description: "A path to the follower's profile" }).exactOptional(),
        profile_image: z.string().meta({ description: 'Profile image (640x640)' }).exactOptional(),
        type_of: z.string().meta({ description: 'user_follower by default' }).exactOptional(),
        user_id: z.int32().meta({ description: "The follower's user id" }).exactOptional(),
      })
      .meta({ description: 'A follower' }),
  ),
})

export const getApiFollowsTagsHandler = defineHandler({ response: z.array(FollowedTagSchema) })

export const getApiOrganizationsUsernameHandler = defineHandler({
  param: z.object({ username: z.string() }),
  response: z.object({}),
})

export const getApiOrganizationsUsernameArticlesHandler = defineHandler({
  param: z.object({ username: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(1000),
      )
      .default(30)
      .exactOptional(),
  }),
  response: z.array(ArticleIndexSchema),
})

export const getApiOrganizationsUsernameUsersHandler = defineHandler({
  param: z.object({ username: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(1000),
      )
      .default(30)
      .exactOptional(),
  }),
  response: z.array(UserSchema),
})

export const getApiPagesHandler = defineHandler({ response: z.array(PageSchema) })

export const postApiPagesHandler = defineHandler({
  json: z.object({
    body_json: z.string().meta({ description: 'For JSON pages, the JSON body' }).exactOptional(),
    body_markdown: z
      .string()
      .meta({ description: 'The text (in markdown) of the ad (required)' })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'For internal use, helps similar pages from one another' })
      .exactOptional(),
    is_top_level_path: z
      .boolean()
      .meta({
        description:
          "If true, the page is available at '/{slug}' instead of '/page/{slug}', use with caution",
      })
      .exactOptional(),
    slug: z
      .string()
      .meta({ description: 'Used to link to this page in URLs, must be unique and URL-safe' })
      .exactOptional(),
    template: z
      .enum(['contained', 'full_within_layout', 'nav_bar_included', 'json'])
      .default('contained')
      .meta({ description: 'Controls what kind of layout the page is rendered in' })
      .exactOptional(),
    title: z.string().meta({ description: 'Title of the page' }).exactOptional(),
  }),
})

export const getApiPagesIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(1),
    ),
  }),
  response: PageSchema,
})

export const putApiPagesIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(1),
    ),
  }),
  json: PageSchema,
  response: PageSchema,
})

export const deleteApiPagesIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(1),
    ),
  }),
  response: PageSchema,
})

export const getApiPodcastEpisodesHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(1000),
      )
      .default(30)
      .exactOptional(),
    username: z.string().exactOptional(),
  }),
  response: z.array(PodcastEpisodeIndexSchema),
})

export const getApiProfileImagesUsernameHandler = defineHandler({
  param: z.object({ username: z.string() }),
  response: z.object({}),
})

export const postApiReactionsHandler = defineHandler({
  query: z.object({
    category: z.enum(['like', 'unicorn', 'exploding_head', 'raised_hands', 'fire']),
    reactable_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    reactable_type: z.enum(['Comment', 'Article', 'User']),
  }),
})

export const postApiReactionsToggleHandler = defineHandler({
  query: z.object({
    category: z.enum(['like', 'unicorn', 'exploding_head', 'raised_hands', 'fire']),
    reactable_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    reactable_type: z.enum(['Comment', 'Article', 'User']),
  }),
})

export const getApiReadinglistHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(1000),
      )
      .default(30)
      .exactOptional(),
  }),
  response: z.array(ArticleIndexSchema),
})

export const getApiTagsHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(1000),
      )
      .default(10)
      .exactOptional(),
  }),
  response: z.array(TagSchema),
})

export const getApiUsersMeHandler = defineHandler({ response: z.object({}) })

export const getApiUsersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: z.object({}),
})

export const putApiUsersIdSuspendHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(1),
    ),
  }),
})

export const putApiUsersIdUnpublishHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(1),
    ),
  }),
})

export const getApiVideosHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(1000),
      )
      .default(24)
      .exactOptional(),
  }),
  response: z.array(VideoArticleSchema),
})
