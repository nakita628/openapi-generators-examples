import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const positionsHandler = new Hono()
  .post(
    '/positions',
    tbValidator(
      'form',
      Type.Object({
        category: Type.Union([
          Type.Literal('Experience'),
          Type.Literal('Education'),
          Type.Literal('Awards'),
          Type.Literal('Affiliations'),
          Type.Literal('Portfolio'),
        ]),
        end_date: Type.Optional(Type.String()),
        organization: Type.String(),
        organization_size: Type.Optional(
          Type.Union([
            Type.Literal('Self-employed'),
            Type.Literal('2 - 9 Employees'),
            Type.Literal('10 - 49 Employees'),
            Type.Literal('50 - 99 Employees'),
            Type.Literal('100 - 499 Employees'),
            Type.Literal('500 - 999 Employees'),
            Type.Literal('1000 - 4999 Employees'),
            Type.Literal('5000+ Employees'),
            Type.Literal("Don't Know"),
          ]),
        ),
        position: Type.Optional(
          Type.Union([
            Type.Literal('Executive Management (C-level)'),
            Type.Literal('VP-level Executive'),
            Type.Literal('Manager / Director / Supervisor'),
            Type.Literal('Systems Development'),
            Type.Literal('Software Development'),
            Type.Literal('Web Developer'),
            Type.Literal('IT Consultant'),
            Type.Literal('Technical Support'),
            Type.Literal('Sales'),
            Type.Literal('Other technology related'),
            Type.Literal('Other non-technology related'),
            Type.Literal('Student'),
            Type.Literal('Retired'),
          ]),
        ),
        role: Type.String(),
        start_date: Type.String(),
        summary: Type.Optional(Type.String()),
        url: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/positions/:ID',
    tbValidator(
      'param',
      Type.Object({
        ID: Codec(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/positions/:ID',
    tbValidator(
      'param',
      Type.Object({
        ID: Codec(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        category: Type.Union([
          Type.Literal('Experience'),
          Type.Literal('Education'),
          Type.Literal('Awards'),
          Type.Literal('Affiliations'),
          Type.Literal('Portfolio'),
        ]),
        end_date: Type.Optional(Type.String()),
        organization: Type.String(),
        organization_size: Type.Optional(
          Type.Union([
            Type.Literal('Self-employed'),
            Type.Literal('2 - 9 Employees'),
            Type.Literal('10 - 49 Employees'),
            Type.Literal('50 - 99 Employees'),
            Type.Literal('100 - 499 Employees'),
            Type.Literal('500 - 999 Employees'),
            Type.Literal('1000 - 4999 Employees'),
            Type.Literal('5000+ Employees'),
            Type.Literal("Don't Know"),
          ]),
        ),
        position: Type.Optional(
          Type.Union([
            Type.Literal('Executive Management (C-level)'),
            Type.Literal('VP-level Executive'),
            Type.Literal('Manager / Director / Supervisor'),
            Type.Literal('Systems Development'),
            Type.Literal('Software Development'),
            Type.Literal('Web Developer'),
            Type.Literal('IT Consultant'),
            Type.Literal('Technical Support'),
            Type.Literal('Sales'),
            Type.Literal('Other technology related'),
            Type.Literal('Other non-technology related'),
            Type.Literal('Student'),
            Type.Literal('Retired'),
          ]),
        ),
        role: Type.String(),
        start_date: Type.String(),
        summary: Type.Optional(Type.String()),
        url: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
