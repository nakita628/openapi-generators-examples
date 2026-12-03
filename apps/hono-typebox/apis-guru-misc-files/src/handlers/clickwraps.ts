import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const clickwrapsHandler = new Hono()
  .get(
    '/clickwraps',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String()),
        per_page: Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/clickwraps',
    tbValidator(
      'form',
      Type.Object({
        body: Type.Optional(
          Type.String({
            description: 'Body text of Clickwrap (supports Markdown formatting).',
            examples: ['[Legal body text]'],
          }),
        ),
        name: Type.Optional(
          Type.String({
            description:
              'Name of the Clickwrap agreement (used when selecting from multiple Clickwrap agreements.)',
            examples: ['Example Site NDA for Files.com Use'],
          }),
        ),
        use_with_bundles: Type.Optional(
          Type.Union([Type.Literal('none'), Type.Literal('available'), Type.Literal('require')], {
            description: 'Use this Clickwrap for Bundles?',
            examples: ['example'],
          }),
        ),
        use_with_inboxes: Type.Optional(
          Type.Union([Type.Literal('none'), Type.Literal('available'), Type.Literal('require')], {
            description: 'Use this Clickwrap for Inboxes?',
            examples: ['example'],
          }),
        ),
        use_with_users: Type.Optional(
          Type.Union([Type.Literal('none'), Type.Literal('require')], {
            description:
              'Use this Clickwrap for User Registrations?  Note: This only applies to User Registrations where the User is invited to your Files.com site using an E-Mail invitation process where they then set their own password.',
            examples: ['example'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clickwraps/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/clickwraps/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/clickwraps/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        body: Type.Optional(
          Type.String({
            description: 'Body text of Clickwrap (supports Markdown formatting).',
            examples: ['[Legal body text]'],
          }),
        ),
        name: Type.Optional(
          Type.String({
            description:
              'Name of the Clickwrap agreement (used when selecting from multiple Clickwrap agreements.)',
            examples: ['Example Site NDA for Files.com Use'],
          }),
        ),
        use_with_bundles: Type.Optional(
          Type.Union([Type.Literal('none'), Type.Literal('available'), Type.Literal('require')], {
            description: 'Use this Clickwrap for Bundles?',
            examples: ['example'],
          }),
        ),
        use_with_inboxes: Type.Optional(
          Type.Union([Type.Literal('none'), Type.Literal('available'), Type.Literal('require')], {
            description: 'Use this Clickwrap for Inboxes?',
            examples: ['example'],
          }),
        ),
        use_with_users: Type.Optional(
          Type.Union([Type.Literal('none'), Type.Literal('require')], {
            description:
              'Use this Clickwrap for User Registrations?  Note: This only applies to User Registrations where the User is invited to your Files.com site using an E-Mail invitation process where they then set their own password.',
            examples: ['example'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
