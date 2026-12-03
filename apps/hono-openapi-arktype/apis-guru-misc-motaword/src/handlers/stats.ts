import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import {
  ClientProjectStatsSchema,
  ClientStringStatsSchema,
  CommissionStatsSchema,
  ErrorSchema,
  PopularLanguagePairsSchema,
  ReportFilterSchema,
  StatsSchema,
} from '../components'

export const statsHandler = new Hono()
  .get(
    '/stats',
    describeRoute({
      description: 'View your client and vendor statistics.',
      operationId: 'getStats',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(StatsSchema) } },
          description: 'Client and vendor statistics for your account',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'UserNotFound',
        },
      },
      summary: 'View your account statistics',
      tags: ['User'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/commissions',
    describeRoute({
      operationId: 'getCommissionStats',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CommissionStatsSchema) } },
          description: "User's commission stats",
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'UnauthorizedUser',
        },
      },
      summary: 'Returns the total commissions stats.',
      tags: ['Stats'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stats/commissions',
    describeRoute({
      operationId: 'getCommissionStatsByFilter',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CommissionStatsSchema) } },
          description: "User's commission stats",
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'UnauthorizedUser',
        },
      },
      summary: 'Returns the total commissions stats by report filter.',
      tags: ['Stats'],
    }),
    validator('json', ReportFilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/popular-pairs',
    describeRoute({
      operationId: 'getPopularPairs',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PopularLanguagePairsSchema) } },
          description: 'Your most ordered language pairs',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'UserNotFound',
        },
      },
      summary: 'View your popular language pairs',
      tags: ['Stats'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/projects',
    describeRoute({
      operationId: 'getProjectStats',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ClientProjectStatsSchema) } },
          description: 'Project statistics for your account',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'UserNotFound',
        },
      },
      summary: 'View your project statistics',
      tags: ['Stats'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/strings',
    describeRoute({
      operationId: 'getStringStats',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ClientStringStatsSchema) } },
          description: 'Translation statistics for your account',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'UserNotFound',
        },
      },
      summary: 'View your translation statistics',
      tags: ['Stats'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
