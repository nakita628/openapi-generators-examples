import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { GetVoicesV2ResponseModelSchema, HTTPValidationErrorSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(GetVoicesV2ResponseModelSchema)),
          },
        },
      },
      '422': {
        description: 'Validation Error',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
        },
      },
    },
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        next_page_token: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              'The next page token to use for pagination. Returned from the previous request. Use this in combination with the has_more flag for reliable pagination.',
            examples: ['0'],
          }),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        search: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              'Search term to filter voices by. Searches in name, description, labels, category.',
          }),
        ),
        sort: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Which field to sort by, one of 'created_at_unix' or 'name'. 'created_at_unix' may not be available for older voices.",
            examples: ['created_at_unix'],
          }),
        ),
        sort_direction: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: "Which direction to sort the voices in. 'asc' or 'desc'.",
            examples: ['desc'],
          }),
        ),
        voice_type: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Type of the voice to filter by. One of 'personal', 'community', 'default', 'workspace', 'non-default', 'non-community', 'saved'. 'non-default' is equal to all but 'default'. 'non-community' is equal to 'personal' and 'workspace' combined (excludes library copies). 'saved' is equal to non-default, but includes default voices if they have been added to a collection.",
          }),
        ),
        category: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Category of the voice to filter by. One of 'premade', 'cloned', 'generated', 'professional'",
          }),
        ),
        fine_tuning_state: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "State of the voice's fine tuning to filter by. Applicable only to professional voices clones. One of 'draft', 'not_verified', 'not_started', 'queued', 'fine_tuning', 'fine_tuned', 'failed', 'delayed'",
          }),
        ),
        collection_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: 'Collection ID to filter voices by.',
          }),
        ),
        gender: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: "Gender used for filtering, based on the voice's 'gender' label.",
            examples: ['male'],
          }),
        ),
        age: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: "Age used for filtering, based on the voice's 'age' label.",
            examples: ['young'],
          }),
        ),
        language: Type.Optional(
          Type.Union([Type.Array(Type.String()), Type.Null()], {
            description:
              "Languages used for filtering, based on the voice's 'language' label. Voices matching any of the given languages are returned.",
            examples: [['en', 'es']],
          }),
        ),
        accent: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description: "Accent used for filtering, based on the voice's 'accent' label.",
            examples: ['american'],
          }),
        ),
        use_cases: Type.Optional(
          Type.Union([Type.Array(Type.String()), Type.Null()], {
            description:
              "Use cases used for filtering, based on the voice's 'use_case' label. Voices matching any of the given use cases are returned.",
            examples: [['conversational', 'narrative_story']],
          }),
        ),
        min_notice_period_days: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ],
            {
              description:
                'Filter to voices whose sharing notice period is at least the given number of days.',
              examples: [30],
            },
          ),
        ),
        include_custom_rates: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
              Type.Null(),
            ],
            {
              description:
                'Whether to include voices that have a custom sharing rate. Defaults to including them.',
              examples: [true],
            },
          ),
        ),
        include_live_moderated: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
              Type.Null(),
            ],
            {
              description:
                'Whether to include voices that have live moderation enabled. Defaults to including them.',
              examples: [true],
            },
          ),
        ),
        high_quality: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
              Type.Null(),
            ],
            {
              description:
                "When true, only return studio-quality voices (those whose category is 'high_quality').",
              examples: [true],
            },
          ),
        ),
        include_total_count: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        voice_ids: Type.Optional(
          Type.Union([Type.Array(Type.String()), Type.Null()], {
            description: 'Voice IDs to lookup by. Maximum 100 voice IDs.',
          }),
        ),
      }),
    ),
  ),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        'xi-api-key': Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              "Your API key. This is required by most endpoints to access our API programmatically. You can view your xi-api-key using the 'Profile' tab on the website.",
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
