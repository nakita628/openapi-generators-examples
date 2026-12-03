import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { GetVoicesV2ResponseModelSchema, HTTPValidationErrorSchema } from '../components'

export const v2Handler = new Hono().get(
  '/v2/voices',
  describeRoute({
    tags: ['voices', 'voices'],
    summary: 'Get Voices V2',
    description:
      'Gets a list of all available voices for a user with search, filtering and pagination.',
    operationId: 'get_user_voices_v2',
    responses: {
      '200': {
        description: 'Successful Response',
        content: { 'application/json': { schema: resolver(GetVoicesV2ResponseModelSchema) } },
      },
      '422': {
        description: 'Validation Error',
        content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
      },
    },
  }),
  validator(
    'query',
    z.object({
      next_page_token: z
        .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
        .meta({
          description:
            'The next page token to use for pagination. Returned from the previous request. Use this in combination with the has_more flag for reliable pagination.',
          examples: ['0'],
        })
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(10)
        .meta({
          description:
            'How many voices to return at maximum. Can not exceed 100, defaults to 10. Page 0 may include more voices due to default voices being included.',
        })
        .exactOptional(),
      search: z
        .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
        .meta({
          description:
            'Search term to filter voices by. Searches in name, description, labels, category.',
        })
        .exactOptional(),
      sort: z
        .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
        .meta({
          description:
            "Which field to sort by, one of 'created_at_unix' or 'name'. 'created_at_unix' may not be available for older voices.",
          examples: ['created_at_unix'],
        })
        .exactOptional(),
      sort_direction: z
        .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
        .meta({
          description: "Which direction to sort the voices in. 'asc' or 'desc'.",
          examples: ['desc'],
        })
        .exactOptional(),
      voice_type: z
        .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
        .meta({
          description:
            "Type of the voice to filter by. One of 'personal', 'community', 'default', 'workspace', 'non-default', 'non-community', 'saved'. 'non-default' is equal to all but 'default'. 'non-community' is equal to 'personal' and 'workspace' combined (excludes library copies). 'saved' is equal to non-default, but includes default voices if they have been added to a collection.",
        })
        .exactOptional(),
      category: z
        .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
        .meta({
          description:
            "Category of the voice to filter by. One of 'premade', 'cloned', 'generated', 'professional'",
        })
        .exactOptional(),
      fine_tuning_state: z
        .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
        .meta({
          description:
            "State of the voice's fine tuning to filter by. Applicable only to professional voices clones. One of 'draft', 'not_verified', 'not_started', 'queued', 'fine_tuning', 'fine_tuned', 'failed', 'delayed'",
        })
        .exactOptional(),
      collection_id: z
        .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
        .meta({ description: 'Collection ID to filter voices by.' })
        .exactOptional(),
      gender: z
        .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
        .meta({
          description: "Gender used for filtering, based on the voice's 'gender' label.",
          examples: ['male'],
        })
        .exactOptional(),
      age: z
        .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
        .meta({
          description: "Age used for filtering, based on the voice's 'age' label.",
          examples: ['young'],
        })
        .exactOptional(),
      language: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .meta({
              description:
                "Languages used for filtering, based on the voice's 'language' label. Voices matching any of the given languages are returned.",
              examples: [['en', 'es']],
            })
            .nullable(),
        )
        .exactOptional(),
      accent: z
        .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
        .meta({
          description: "Accent used for filtering, based on the voice's 'accent' label.",
          examples: ['american'],
        })
        .exactOptional(),
      use_cases: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .meta({
              description:
                "Use cases used for filtering, based on the voice's 'use_case' label. Voices matching any of the given use cases are returned.",
              examples: [['conversational', 'narrative_story']],
            })
            .nullable(),
        )
        .exactOptional(),
      min_notice_period_days: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .meta({
              description:
                'Filter to voices whose sharing notice period is at least the given number of days.',
              examples: [30],
            })
            .nullable(),
        )
        .exactOptional(),
      include_custom_rates: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([z.stringbool(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
            .meta({
              description:
                'Whether to include voices that have a custom sharing rate. Defaults to including them.',
              examples: [true],
            })
            .nullable(),
        )
        .exactOptional(),
      include_live_moderated: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([z.stringbool(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
            .meta({
              description:
                'Whether to include voices that have live moderation enabled. Defaults to including them.',
              examples: [true],
            })
            .nullable(),
        )
        .exactOptional(),
      high_quality: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([z.stringbool(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
            .meta({
              description:
                "When true, only return studio-quality voices (those whose category is 'high_quality').",
              examples: [true],
            })
            .nullable(),
        )
        .exactOptional(),
      include_total_count: z
        .stringbool()
        .default(true)
        .meta({
          description:
            'Whether to include the total count of voices found in the response. NOTE: The total_count value is a live snapshot and may change between requests as users create, modify, or delete voices. For pagination, rely on the has_more flag instead. Only enable this when you actually need the total count (e.g., for display purposes), as it incurs a performance cost.',
          examples: [true],
        })
        .exactOptional(),
      voice_ids: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .meta({ description: 'Voice IDs to lookup by. Maximum 100 voice IDs.' })
            .nullable(),
        )
        .exactOptional(),
    }),
  ),
  validator(
    'header',
    z.object({
      'xi-api-key': z
        .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
        .meta({
          description:
            "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
