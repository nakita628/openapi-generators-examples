import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  BankAccountSchema,
  BankAccountCreatePlainSchema,
  BankAccountCreateTokenSchema,
  BankAccountUpdatePlainSchema,
  ResourceIdSchema,
  ConflictResponse,
  ForbiddenResponse,
  NotFoundResponse,
  UnauthorizedResponse,
  ValidationErrorResponse,
} from '../components'

export const bankAccountsHandler = new Hono()
  .get(
    '/bank-accounts',
    describeRoute({
      description: 'Retrieve a list of Bank Accounts.\n',
      operationId: 'GetBankAccountCollection',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(BankAccountSchema)) } },
          description: 'A list of Bank Accounts was retrieved successfully.',
          headers: {
            'Pagination-Limit': { $ref: '#/components/headers/Pagination-Limit' },
            'Pagination-Offset': { $ref: '#/components/headers/Pagination-Offset' },
            'Pagination-Total': { $ref: '#/components/headers/Pagination-Total' },
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
      },
      summary: 'Retrieve a list of bank accounts',
      tags: ['Bank Accounts'],
    }),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        q: z.string().exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        filter: z.string().exactOptional(),
        expand: z.string().exactOptional(),
      }),
    ),
    validator('header', z.object({ 'organization-id': ResourceIdSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bank-accounts',
    describeRoute({
      description: 'Create a Bank Account.\n',
      operationId: 'PostBankAccount',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(BankAccountSchema) } },
          description: 'Bank Account was created.',
          headers: {
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '422': ValidationErrorResponse,
      },
      summary: 'Create a Bank Account',
      tags: ['Bank Accounts'],
    }),
    validator('header', z.object({ 'organization-id': ResourceIdSchema.exactOptional() })),
    validator('json', z.xor([BankAccountCreateTokenSchema, BankAccountCreatePlainSchema])),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bank-accounts/:id',
    describeRoute({
      description: 'Retrieve a Bank Account with specified identifier string.\n',
      operationId: 'GetBankAccount',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BankAccountSchema) } },
          description: 'Bank Account was retrieved successfully.',
          headers: {
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
      summary: 'Retrieve a Bank Account',
      tags: ['Bank Accounts'],
    }),
    validator(
      'param',
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
      }),
    ),
    validator('header', z.object({ 'organization-id': ResourceIdSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/bank-accounts/:id',
    describeRoute({
      description: 'Create or update a BankAccount with predefined identifier string.\n',
      operationId: 'PutBankAccount',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BankAccountSchema) } },
          description: 'BankAccount was updated.',
          headers: {
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '201': {
          content: { 'application/json': { schema: resolver(BankAccountSchema) } },
          description: 'BankAccount was created.',
          headers: {
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '422': ValidationErrorResponse,
      },
      summary: 'Create a Bank Account with predefined ID',
      tags: ['Bank Accounts'],
    }),
    validator(
      'param',
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
      }),
    ),
    validator('header', z.object({ 'organization-id': ResourceIdSchema.exactOptional() })),
    validator('json', z.xor([BankAccountCreateTokenSchema, BankAccountCreatePlainSchema])),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/bank-accounts/:id',
    describeRoute({
      description:
        "Update bank account's values except for the account number and routing. number.\n",
      operationId: 'PatchBankAccount',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BankAccountSchema) } },
          description: 'Bank Account was updated.',
          headers: {
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '422': ValidationErrorResponse,
      },
      summary: "Update a bank account's values",
      tags: ['Bank Accounts'],
    }),
    validator(
      'param',
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
      }),
    ),
    validator('header', z.object({ 'organization-id': ResourceIdSchema.exactOptional() })),
    validator('json', BankAccountUpdatePlainSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bank-accounts/:id/deactivation',
    describeRoute({
      description: 'Deactivate a Bank Account.\n',
      operationId: 'PostBankAccountDeactivation',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(BankAccountSchema) } },
          description: 'Bank Account was deactivated.',
          headers: {
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '409': ConflictResponse,
      },
      summary: 'Deactivate a Bank Account',
      tags: ['Bank Accounts'],
    }),
    validator(
      'param',
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
      }),
    ),
    validator('header', z.object({ 'organization-id': ResourceIdSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
