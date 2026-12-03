import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const anythingHandler = new Hono()
  .get(
    '/anything/strings',
    tbValidator(
      'json',
      Type.Object({
        enum: Type.Optional(
          Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2)], {
            description: "A regular ol' enum",
          }),
        ),
        'enum *required': Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2)], {
          description: "A regular ol' enum",
        }),
        'enum (with default)': Type.Optional(
          Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2)], {
            description: 'This enum has a `default` of `1`.',
            default: 1,
          }),
        ),
        'enum (with default) *required': Type.Optional(
          Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2)], {
            description:
              'A required enum with a default (if a field is required it should probably always have a default, eh?)',
            default: 2,
          }),
        ),
        'enum (with example)': Type.Optional(
          Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2)], {
            description: 'This enum has a `example` of `1`.',
            examples: [1],
          }),
        ),
        'enum (with example) *required': Type.Union(
          [Type.Literal(0), Type.Literal(1), Type.Literal(2)],
          { description: 'This enum has a `example` of `1` and is required.', examples: [1] },
        ),
        'enum (with empty option)': Type.Optional(
          Type.Union([Type.Literal(''), Type.Literal(0), Type.Literal(1), Type.Literal(2)], {
            description: 'This enum has an empty string (`""`) as one of its available options.',
          }),
        ),
        'enum (with duplicate options)': Type.Optional(
          Type.Union(
            [Type.Literal(''), Type.Literal(''), Type.Literal(0), Type.Literal(2), Type.Literal(2)],
            {
              description:
                'This enum has multiple duplicate options, they should get deduped in the UI',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/anything/strings',
    tbValidator(
      'json',
      Type.Object({
        enum: Type.Optional(
          Type.Union([Type.Literal(true), Type.Literal(false)], {
            description: "A regular ol' enum",
          }),
        ),
        'enum *required': Type.Union([Type.Literal(true), Type.Literal(false)], {
          description: "A regular ol' enum",
        }),
        'enum (with default)': Type.Optional(
          Type.Union([Type.Literal(true), Type.Literal(false)], {
            description: 'This enum has a `default` of `false`.',
            default: false,
          }),
        ),
        'enum (with default) *required': Type.Optional(
          Type.Union([Type.Literal(true), Type.Literal(false)], {
            description:
              'A required enum with a default (if a field is required it should probably always have a default, eh?)',
            default: true,
          }),
        ),
        'enum (with example) *required': Type.Unknown(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/strings',
    tbValidator(
      'json',
      Type.Object({
        enum: Type.Optional(
          Type.Union([Type.Literal('available'), Type.Literal('pending'), Type.Literal('sold')], {
            description: "A regular ol' enum",
          }),
        ),
        'enum *required': Type.Union(
          [Type.Literal('available'), Type.Literal('pending'), Type.Literal('sold')],
          { description: "A regular ol' enum" },
        ),
        'enum (with default)': Type.Optional(
          Type.Union([Type.Literal('available'), Type.Literal('pending'), Type.Literal('sold')], {
            description: 'This enum has a `default` of `available`.',
            default: 'available',
          }),
        ),
        'enum (with default) *required': Type.Optional(
          Type.Union([Type.Literal('available'), Type.Literal('pending'), Type.Literal('sold')], {
            description:
              'A required enum with a default (if a field is required it should probably always have a default, eh?)',
            default: 'available',
          }),
        ),
        'enum (with example)': Type.Optional(
          Type.Union([Type.Literal('available'), Type.Literal('pending'), Type.Literal('sold')], {
            description: 'This enum has a `example` of `pending`.',
            examples: ['pending'],
          }),
        ),
        'enum (with example) *required': Type.Union(
          [Type.Literal('available'), Type.Literal('pending'), Type.Literal('sold')],
          {
            description: 'This enum has a `example` of `pending` and is required.',
            examples: ['pending'],
          },
        ),
        'enum (with non-value example)': Type.Optional(
          Type.Union([Type.Literal('available'), Type.Literal('pending'), Type.Literal('sold')], {
            description:
              "This enum has an example that isn't part of the enum, so the option does not get hidden",
            examples: ['Choose...'],
          }),
        ),
        'enum (with non-value example) *required': Type.Union(
          [Type.Literal('available'), Type.Literal('pending'), Type.Literal('sold')],
          {
            description:
              "This enum has an example that isn't part of the enum, so the option does not get hidden",
            examples: ['Choose...'],
          },
        ),
        'enum (with empty option)': Type.Optional(
          Type.Union(
            [
              Type.Literal(''),
              Type.Literal('available'),
              Type.Literal('pending'),
              Type.Literal('sold'),
            ],
            {
              description: 'This enum has an empty string (`""`) as one of its available options.',
            },
          ),
        ),
        'enum (with duplicate options)': Type.Optional(
          Type.Union(
            [
              Type.Literal(''),
              Type.Literal(''),
              Type.Literal('available'),
              Type.Literal('available'),
            ],
            {
              description:
                'This enum has multiple duplicate options, they should get deduped in the UI',
            },
          ),
        ),
        'enum (with empty option and empty default)': Type.Optional(
          Type.Literal('', {
            description:
              'This enum has a an empty string (`""`) as its only available option, and that same value is set as its `default`.',
            default: '',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
