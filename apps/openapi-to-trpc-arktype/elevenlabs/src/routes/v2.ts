import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetVoicesV2ResponseModelSchema } from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  getV2Voices: t.procedure
    .input(
      type({
        'next_page_token?': type('string | null').describe(
          'The next page token to use for pagination. Returned from the previous request. Use this in combination with the has_more flag for reliable pagination.',
        ),
        'page_size?': type('number.integer').describe(
          'How many voices to return at maximum. Can not exceed 100, defaults to 10. Page 0 may include more voices due to default voices being included.',
        ),
        'search?': type('string | null').describe(
          'Search term to filter voices by. Searches in name, description, labels, category.',
        ),
        'sort?': type('string | null').describe(
          "Which field to sort by, one of 'created_at_unix' or 'name'. 'created_at_unix' may not be available for older voices.",
        ),
        'sort_direction?': type('string | null').describe(
          "Which direction to sort the voices in. 'asc' or 'desc'.",
        ),
        'voice_type?': type('string | null').describe(
          "Type of the voice to filter by. One of 'personal', 'community', 'default', 'workspace', 'non-default', 'non-community', 'saved'. 'non-default' is equal to all but 'default'. 'non-community' is equal to 'personal' and 'workspace' combined (excludes library copies). 'saved' is equal to non-default, but includes default voices if they have been added to a collection.",
        ),
        'category?': type('string | null').describe(
          "Category of the voice to filter by. One of 'premade', 'cloned', 'generated', 'professional'",
        ),
        'fine_tuning_state?': type('string | null').describe(
          "State of the voice's fine tuning to filter by. Applicable only to professional voices clones. One of 'draft', 'not_verified', 'not_started', 'queued', 'fine_tuning', 'fine_tuned', 'failed', 'delayed'",
        ),
        'collection_id?': type('string | null').describe('Collection ID to filter voices by.'),
        'gender?': type('string | null').describe(
          "Gender used for filtering, based on the voice's 'gender' label.",
        ),
        'age?': type('string | null').describe(
          "Age used for filtering, based on the voice's 'age' label.",
        ),
        'language?': type('string[] | null').describe(
          "Languages used for filtering, based on the voice's 'language' label. Voices matching any of the given languages are returned.",
        ),
        'accent?': type('string | null').describe(
          "Accent used for filtering, based on the voice's 'accent' label.",
        ),
        'use_cases?': type('string[] | null').describe(
          "Use cases used for filtering, based on the voice's 'use_case' label. Voices matching any of the given use cases are returned.",
        ),
        'min_notice_period_days?': type('number.integer | null').describe(
          'Filter to voices whose sharing notice period is at least the given number of days.',
        ),
        'include_custom_rates?': type('boolean | null').describe(
          'Whether to include voices that have a custom sharing rate. Defaults to including them.',
        ),
        'include_live_moderated?': type('boolean | null').describe(
          'Whether to include voices that have live moderation enabled. Defaults to including them.',
        ),
        'high_quality?': type('boolean | null').describe(
          "When true, only return studio-quality voices (those whose category is 'high_quality').",
        ),
        'include_total_count?': type('boolean').describe(
          'Whether to include the total count of voices found in the response. NOTE: The total_count value is a live snapshot and may change between requests as users create, modify, or delete voices. For pagination, rely on the has_more flag instead. Only enable this when you actually need the total count (e.g., for display purposes), as it incurs a performance cost.',
        ),
        'voice_ids?': type('string[] | null').describe(
          'Voice IDs to lookup by. Maximum 100 voice IDs.',
        ),
      }),
    )
    .output(GetVoicesV2ResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
