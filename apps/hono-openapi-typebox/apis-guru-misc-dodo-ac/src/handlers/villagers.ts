import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { Error400Schema, Error401Schema, Error500Schema, VillagerSchema } from '../components'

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

export const villagersHandler = new Hono().get(
  '/villagers',
  describeRoute({
    description:
      'This endpoint retrieves villager information from the entire *Animal Crossing* series, with the option to filter by species, personality, game, and/or birthday. Filters use the AND operator (e.g. asking for villagers who have species `frog` and personality `smug` will return all smug frogs). Note that villagers only include the animals that act as residents. Special characters, such as Tom Nook and Isabelle, are not accessed through this endpoint.',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(VillagerSchema))) },
        },
        description: 'A JSON array of villagers.',
      },
      '400': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error400Schema)) } },
        description: 'One of the inputs (usually query parameters) has an invalid value.',
      },
      '401': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error401Schema)) } },
        description: 'Failed to authenticate user from `X-API-KEY`.',
      },
      '500': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error500Schema)) } },
        description: 'There was an error fetching the requested data.',
      },
    },
    summary: 'Villagers',
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        name: Type.Optional(Type.String()),
        species: Type.Optional(
          Type.Union([
            Type.Literal('alligator'),
            Type.Literal('anteater'),
            Type.Literal('bear'),
            Type.Literal('bird'),
            Type.Literal('bull'),
            Type.Literal('cat'),
            Type.Literal('cub'),
            Type.Literal('chicken'),
            Type.Literal('cow'),
            Type.Literal('deer'),
            Type.Literal('dog'),
            Type.Literal('duck'),
            Type.Literal('eagle'),
            Type.Literal('elephant'),
            Type.Literal('frog'),
            Type.Literal('goat'),
            Type.Literal('gorilla'),
            Type.Literal('hamster'),
            Type.Literal('hippo'),
            Type.Literal('horse'),
            Type.Literal('koala'),
            Type.Literal('kangaroo'),
            Type.Literal('lion'),
            Type.Literal('monkey'),
            Type.Literal('mouse'),
            Type.Literal('octopus'),
            Type.Literal('ostrich'),
            Type.Literal('penguin'),
            Type.Literal('pig'),
            Type.Literal('rabbit'),
            Type.Literal('rhino'),
            Type.Literal('sheep'),
            Type.Literal('squirrel'),
            Type.Literal('tiger'),
            Type.Literal('wolf'),
          ]),
        ),
        personality: Type.Optional(
          Type.Union([
            Type.Literal('lazy'),
            Type.Literal('jock'),
            Type.Literal('cranky'),
            Type.Literal('smug'),
            Type.Literal('normal'),
            Type.Literal('peppy'),
            Type.Literal('snooty'),
            Type.Literal('sisterly'),
          ]),
        ),
        game: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('DNM'),
              Type.Literal('AC'),
              Type.Literal('E_PLUS'),
              Type.Literal('WW'),
              Type.Literal('CF'),
              Type.Literal('NL'),
              Type.Literal('WA'),
              Type.Literal('NH'),
              Type.Literal('FILM'),
              Type.Literal('HHD'),
              Type.Literal('PC'),
            ]),
          ),
        ),
        birthmonth: Type.Optional(Type.String()),
        birthday: Type.Optional(Type.String()),
        nhdetails: Type.Optional(Type.String()),
        excludedetails: Type.Optional(Type.String()),
        thumbsize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
  ),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        'x-api-key': Type.String({ format: 'uuid' }),
        'accept-version': Type.String(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
