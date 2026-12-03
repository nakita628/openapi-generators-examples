import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        category: z.enum(['Experience', 'Education', 'Awards', 'Affiliations', 'Portfolio']),
        end_date: z.string().exactOptional(),
        organization: z.string(),
        organization_size: z
          .enum([
            'Self-employed',
            '2 - 9 Employees',
            '10 - 49 Employees',
            '50 - 99 Employees',
            '100 - 499 Employees',
            '500 - 999 Employees',
            '1000 - 4999 Employees',
            '5000+ Employees',
            "Don't Know",
          ])
          .exactOptional(),
        position: z
          .enum([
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
          ])
          .exactOptional(),
        role: z.string(),
        start_date: z.string(),
        summary: z.string().exactOptional(),
        url: z.string().exactOptional(),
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
      z.object({
        ID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1),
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
      z.object({
        ID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1),
        ),
      }),
    ),
    validator(
      'form',
      z.object({
        category: z.enum(['Experience', 'Education', 'Awards', 'Affiliations', 'Portfolio']),
        end_date: z.string().exactOptional(),
        organization: z.string(),
        organization_size: z
          .enum([
            'Self-employed',
            '2 - 9 Employees',
            '10 - 49 Employees',
            '50 - 99 Employees',
            '100 - 499 Employees',
            '500 - 999 Employees',
            '1000 - 4999 Employees',
            '5000+ Employees',
            "Don't Know",
          ])
          .exactOptional(),
        position: z
          .enum([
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
          ])
          .exactOptional(),
        role: z.string(),
        start_date: z.string(),
        summary: z.string().exactOptional(),
        url: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
