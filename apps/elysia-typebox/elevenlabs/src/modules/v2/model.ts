import { t, type UnwrapSchema } from 'elysia'

export const V2Model = {
  get_user_voices_v2Query: t.Object({
    next_page_token: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['0'],
        title: 'Next Page Token',
        description:
          'The next page token to use for pagination. Returned from the previous request. Use this in combination with the has_more flag for reliable pagination.',
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Page Size',
        description:
          'How many voices to return at maximum. Can not exceed 100, defaults to 10. Page 0 may include more voices due to default voices being included.',
        default: 10,
      }),
    ),
    search: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Search',
        description:
          'Search term to filter voices by. Searches in name, description, labels, category.',
      }),
    ),
    sort: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['created_at_unix'],
        title: 'Sort',
        description:
          "Which field to sort by, one of 'created_at_unix' or 'name'. 'created_at_unix' may not be available for older voices.",
      }),
    ),
    sort_direction: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['desc'],
        title: 'Sort Direction',
        description: "Which direction to sort the voices in. 'asc' or 'desc'.",
      }),
    ),
    voice_type: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Voice Type',
        description:
          "Type of the voice to filter by. One of 'personal', 'community', 'default', 'workspace', 'non-default', 'non-community', 'saved'. 'non-default' is equal to all but 'default'. 'non-community' is equal to 'personal' and 'workspace' combined (excludes library copies). 'saved' is equal to non-default, but includes default voices if they have been added to a collection.",
      }),
    ),
    category: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Category',
        description:
          "Category of the voice to filter by. One of 'premade', 'cloned', 'generated', 'professional'",
      }),
    ),
    fine_tuning_state: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Fine Tuning State',
        description:
          "State of the voice's fine tuning to filter by. Applicable only to professional voices clones. One of 'draft', 'not_verified', 'not_started', 'queued', 'fine_tuning', 'fine_tuned', 'failed', 'delayed'",
      }),
    ),
    collection_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Collection Id',
        description: 'Collection ID to filter voices by.',
      }),
    ),
    gender: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['male'],
        title: 'Gender',
        description: "Gender used for filtering, based on the voice's 'gender' label.",
      }),
    ),
    age: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['young'],
        title: 'Age',
        description: "Age used for filtering, based on the voice's 'age' label.",
      }),
    ),
    language: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        examples: [['en', 'es']],
        title: 'Language',
        description:
          "Languages used for filtering, based on the voice's 'language' label. Voices matching any of the given languages are returned.",
      }),
    ),
    accent: t.Optional(
      t.Union([t.String(), t.Null()], {
        examples: ['american'],
        title: 'Accent',
        description: "Accent used for filtering, based on the voice's 'accent' label.",
      }),
    ),
    use_cases: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        examples: [['conversational', 'narrative_story']],
        title: 'Use Cases',
        description:
          "Use cases used for filtering, based on the voice's 'use_case' label. Voices matching any of the given use cases are returned.",
      }),
    ),
    min_notice_period_days: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        examples: [30],
        title: 'Min Notice Period Days',
        description:
          'Filter to voices whose sharing notice period is at least the given number of days.',
      }),
    ),
    include_custom_rates: t.Optional(
      t.Union([t.Boolean(), t.Null()], {
        examples: [true],
        title: 'Include Custom Rates',
        description:
          'Whether to include voices that have a custom sharing rate. Defaults to including them.',
      }),
    ),
    include_live_moderated: t.Optional(
      t.Union([t.Boolean(), t.Null()], {
        examples: [true],
        title: 'Include Live Moderated',
        description:
          'Whether to include voices that have live moderation enabled. Defaults to including them.',
      }),
    ),
    high_quality: t.Optional(
      t.Union([t.Boolean(), t.Null()], {
        examples: [true],
        title: 'High Quality',
        description:
          "When true, only return studio-quality voices (those whose category is 'high_quality').",
      }),
    ),
    include_total_count: t.Optional(
      t.Boolean({
        examples: [true],
        title: 'Include Total Count',
        description:
          'Whether to include the total count of voices found in the response. NOTE: The total_count value is a live snapshot and may change between requests as users create, modify, or delete voices. For pagination, rely on the has_more flag instead. Only enable this when you actually need the total count (e.g., for display purposes), as it incurs a performance cost.',
        default: true,
      }),
    ),
    voice_ids: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        title: 'Voice Ids',
        description: 'Voice IDs to lookup by. Maximum 100 voice IDs.',
      }),
    ),
  }),
  get_user_voices_v2Headers: t.Object({
    'xi-api-key': t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xi-Api-Key',
        description:
          "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
      }),
    ),
  }),
} as const

export type V2Model = { [k in keyof typeof V2Model]: UnwrapSchema<(typeof V2Model)[k]> }
