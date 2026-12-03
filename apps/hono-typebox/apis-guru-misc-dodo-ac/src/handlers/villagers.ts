import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const villagersHandler = new Hono().get(
  '/villagers',
  tbValidator(
    'query',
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
  tbValidator(
    'header',
    Type.Object({ 'x-api-key': Type.String({ format: 'uuid' }), 'accept-version': Type.String() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
