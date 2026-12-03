import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      next_page_token: v.optional(
        v.pipe(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
          v.description(
            'The next page token to use for pagination. Returned from the previous request. Use this in combination with the has_more flag for reliable pagination.',
          ),
          v.metadata({ examples: ['0'] }),
        ),
      ),
      page_size: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          '10',
        ),
        v.description(
          'How many voices to return at maximum. Can not exceed 100, defaults to 10. Page 0 may include more voices due to default voices being included.',
        ),
        v.metadata({ default: 10 }),
      ),
      search: v.optional(
        v.pipe(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
          v.description(
            'Search term to filter voices by. Searches in name, description, labels, category.',
          ),
        ),
      ),
      sort: v.optional(
        v.pipe(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
          v.description(
            "Which field to sort by, one of 'created_at_unix' or 'name'. 'created_at_unix' may not be available for older voices.",
          ),
          v.metadata({ examples: ['created_at_unix'] }),
        ),
      ),
      sort_direction: v.optional(
        v.pipe(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
          v.description("Which direction to sort the voices in. 'asc' or 'desc'."),
          v.metadata({ examples: ['desc'] }),
        ),
      ),
      voice_type: v.optional(
        v.pipe(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
          v.description(
            "Type of the voice to filter by. One of 'personal', 'community', 'default', 'workspace', 'non-default', 'non-community', 'saved'. 'non-default' is equal to all but 'default'. 'non-community' is equal to 'personal' and 'workspace' combined (excludes library copies). 'saved' is equal to non-default, but includes default voices if they have been added to a collection.",
          ),
        ),
      ),
      category: v.optional(
        v.pipe(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
          v.description(
            "Category of the voice to filter by. One of 'premade', 'cloned', 'generated', 'professional'",
          ),
        ),
      ),
      fine_tuning_state: v.optional(
        v.pipe(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
          v.description(
            "State of the voice's fine tuning to filter by. Applicable only to professional voices clones. One of 'draft', 'not_verified', 'not_started', 'queued', 'fine_tuning', 'fine_tuned', 'failed', 'delayed'",
          ),
        ),
      ),
      collection_id: v.optional(
        v.pipe(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
          v.description('Collection ID to filter voices by.'),
        ),
      ),
      gender: v.optional(
        v.pipe(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
          v.description("Gender used for filtering, based on the voice's 'gender' label."),
          v.metadata({ examples: ['male'] }),
        ),
      ),
      age: v.optional(
        v.pipe(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
          v.description("Age used for filtering, based on the voice's 'age' label."),
          v.metadata({ examples: ['young'] }),
        ),
      ),
      language: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
          v.description(
            "Languages used for filtering, based on the voice's 'language' label. Voices matching any of the given languages are returned.",
          ),
          v.metadata({ examples: [['en', 'es']] }),
        ),
      ),
      accent: v.optional(
        v.pipe(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
          v.description("Accent used for filtering, based on the voice's 'accent' label."),
          v.metadata({ examples: ['american'] }),
        ),
      ),
      use_cases: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
          v.description(
            "Use cases used for filtering, based on the voice's 'use_case' label. Voices matching any of the given use cases are returned.",
          ),
          v.metadata({ examples: [['conversational', 'narrative_story']] }),
        ),
      ),
      min_notice_period_days: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
          v.description(
            'Filter to voices whose sharing notice period is at least the given number of days.',
          ),
          v.metadata({ examples: [30] }),
        ),
      ),
      include_custom_rates: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
          v.description(
            'Whether to include voices that have a custom sharing rate. Defaults to including them.',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      include_live_moderated: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
          v.description(
            'Whether to include voices that have live moderation enabled. Defaults to including them.',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      high_quality: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
          v.description(
            "When true, only return studio-quality voices (those whose category is 'high_quality').",
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      include_total_count: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        v.description(
          'Whether to include the total count of voices found in the response. NOTE: The total_count value is a live snapshot and may change between requests as users create, modify, or delete voices. For pagination, rely on the has_more flag instead. Only enable this when you actually need the total count (e.g., for display purposes), as it incurs a performance cost.',
        ),
        v.metadata({ examples: [true] }),
      ),
      voice_ids: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
          v.description('Voice IDs to lookup by. Maximum 100 voice IDs.'),
        ),
      ),
    }),
  ),
  validator(
    'header',
    v.partial(
      v.object({
        'xi-api-key': v.pipe(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
          v.description(
            "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
