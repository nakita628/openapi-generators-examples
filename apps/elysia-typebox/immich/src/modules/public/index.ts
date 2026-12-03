import { Elysia } from 'elysia'
import {
  PublicConfigDtoSchema,
  PublicConfigFFmpegDtoSchema,
  PublicConfigFFmpegRealtimeDtoSchema,
  PublicConfigMapDtoSchema,
  PublicConfigOAuthDtoSchema,
  PublicConfigPasskeyDtoSchema,
  PublicConfigPasswordLoginDtoSchema,
  PublicConfigServerDtoSchema,
} from '../../components/schemas'
import { PublicModel } from './model'

export const publicModule = new Elysia()
  .model({
    PublicConfigDto: PublicConfigDtoSchema,
    PublicConfigFFmpegDto: PublicConfigFFmpegDtoSchema,
    PublicConfigFFmpegRealtimeDto: PublicConfigFFmpegRealtimeDtoSchema,
    PublicConfigMapDto: PublicConfigMapDtoSchema,
    PublicConfigOAuthDto: PublicConfigOAuthDtoSchema,
    PublicConfigPasskeyDto: PublicConfigPasskeyDtoSchema,
    PublicConfigPasswordLoginDto: PublicConfigPasswordLoginDtoSchema,
    PublicConfigServerDto: PublicConfigServerDtoSchema,
  })
  .get('/public/config', () => { throw new Error('Not implemented') }, {
    response: { 200: 'PublicConfigDto' },
    detail: {
      tags: ['Config (public)'],
      summary: 'Get the public configuration',
      description: 'Retrieve the system configuration properties that are visible to everyone.',
      operationId: 'getPublicConfig',
    },
  })
  .get('/public/config/defaults', () => { throw new Error('Not implemented') }, {
    response: { 200: 'PublicConfigDto' },
    detail: {
      tags: ['Config (public)'],
      summary: 'Get the public configuration defaults',
      description:
        'Retrieve the default value of the configuration properties that are visible to everyone.',
      operationId: 'getPublicConfigDefaults',
    },
  })
