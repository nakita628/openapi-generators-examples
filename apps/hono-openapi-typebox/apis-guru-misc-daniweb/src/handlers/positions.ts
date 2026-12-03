import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  EndpointDeletePositionsIDSchema,
  EndpointPatchPositionsIDSchema,
  EndpointPostPositionsSchema,
} from '../components'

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

export const positionsHandler = new Hono()
  .post(
    '/positions',
    describeRoute({
      description: "Update the OAuth'ed end user's Curriculum Vitae by adding a position.",
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EndpointPostPositionsSchema)),
            },
          },
          description: 'Valid Response',
        },
      },
      security: [
        { explicit_flow: ['profile_read', 'profile_write'] },
        { implicit_flow: ['profile_read', 'profile_write'] },
      ],
      tags: ['positions'],
    }),
    validator(
      'form',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/positions/:ID',
    describeRoute({
      description: "Remove an item from the OAuth'ed end user's Curriculum Vitae.",
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EndpointDeletePositionsIDSchema)),
            },
          },
          description: 'Valid Response',
        },
      },
      security: [
        { explicit_flow: ['profile_read', 'profile_write'] },
        { implicit_flow: ['profile_read', 'profile_write'] },
      ],
      tags: ['positions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/positions/:ID',
    describeRoute({
      description:
        "Update the OAuth'ed end user's Curriculum Vitae by modifying an existing position.",
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EndpointPatchPositionsIDSchema)),
            },
          },
          description: 'Valid Response',
        },
      },
      security: [
        { explicit_flow: ['profile_read', 'profile_write'] },
        { implicit_flow: ['profile_read', 'profile_write'] },
      ],
      tags: ['positions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator(
      'form',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
