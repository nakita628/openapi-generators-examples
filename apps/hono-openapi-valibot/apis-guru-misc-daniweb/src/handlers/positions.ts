import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  EndpointDeletePositionsIDSchema,
  EndpointPatchPositionsIDSchema,
  EndpointPostPositionsSchema,
} from '../components'

export const positionsHandler = new Hono()
  .post(
    '/positions',
    describeRoute({
      description: "Update the OAuth'ed end user's Curriculum Vitae by adding a position.",
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EndpointPostPositionsSchema) } },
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
      v.object({
        category: v.picklist(['Experience', 'Education', 'Awards', 'Affiliations', 'Portfolio']),
        end_date: v.optional(v.string()),
        organization: v.string(),
        organization_size: v.optional(
          v.picklist([
            'Self-employed',
            '2 - 9 Employees',
            '10 - 49 Employees',
            '50 - 99 Employees',
            '100 - 499 Employees',
            '500 - 999 Employees',
            '1000 - 4999 Employees',
            '5000+ Employees',
            "Don't Know",
          ]),
        ),
        position: v.optional(
          v.picklist([
            'Executive Management (C-level)',
            'VP-level Executive',
            'Manager / Director / Supervisor',
            'Systems Development',
            'Software Development',
            'Web Developer',
            'IT Consultant',
            'Technical Support',
            'Sales',
            'Other technology related',
            'Other non-technology related',
            'Student',
            'Retired',
          ]),
        ),
        role: v.string(),
        start_date: v.string(),
        summary: v.optional(v.string()),
        url: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/positions/:ID',
    describeRoute({
      description: "Remove an item from the OAuth'ed end user's Curriculum Vitae.",
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EndpointDeletePositionsIDSchema) } },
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
      v.object({
        ID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
      }),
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
          content: { 'application/json': { schema: resolver(EndpointPatchPositionsIDSchema) } },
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
      v.object({
        ID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
      }),
    ),
    validator(
      'form',
      v.object({
        category: v.picklist(['Experience', 'Education', 'Awards', 'Affiliations', 'Portfolio']),
        end_date: v.optional(v.string()),
        organization: v.string(),
        organization_size: v.optional(
          v.picklist([
            'Self-employed',
            '2 - 9 Employees',
            '10 - 49 Employees',
            '50 - 99 Employees',
            '100 - 499 Employees',
            '500 - 999 Employees',
            '1000 - 4999 Employees',
            '5000+ Employees',
            "Don't Know",
          ]),
        ),
        position: v.optional(
          v.picklist([
            'Executive Management (C-level)',
            'VP-level Executive',
            'Manager / Director / Supervisor',
            'Systems Development',
            'Software Development',
            'Web Developer',
            'IT Consultant',
            'Technical Support',
            'Sales',
            'Other technology related',
            'Other non-technology related',
            'Student',
            'Retired',
          ]),
        ),
        role: v.string(),
        start_date: v.string(),
        summary: v.optional(v.string()),
        url: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
