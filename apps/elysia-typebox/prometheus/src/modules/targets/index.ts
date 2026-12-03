import { Elysia } from 'elysia'
import {
  ConfigSchema,
  DroppedTargetSchema,
  ErrorSchema,
  LabelsSchema,
  MetricMetadataSchema,
  RelabelStepSchema,
  RelabelStepsResponseSchema,
  TargetSchema,
  TargetDiscoverySchema,
  TargetMetadataOutputBodySchema,
  TargetRelabelStepsOutputBodySchema,
  TargetsOutputBodySchema,
} from '../../components/schemas'
import { TargetsModel } from './model'

export const targets = new Elysia()
  .model({
    Config: ConfigSchema,
    DroppedTarget: DroppedTargetSchema,
    Error: ErrorSchema,
    Labels: LabelsSchema,
    MetricMetadata: MetricMetadataSchema,
    RelabelStep: RelabelStepSchema,
    RelabelStepsResponse: RelabelStepsResponseSchema,
    Target: TargetSchema,
    TargetDiscovery: TargetDiscoverySchema,
    TargetMetadataOutputBody: TargetMetadataOutputBodySchema,
    TargetRelabelStepsOutputBody: TargetRelabelStepsOutputBodySchema,
    TargetsOutputBody: TargetsOutputBodySchema,
  })
  .get('/targets', ({ query }) => { throw new Error('Not implemented') }, {
    query: TargetsModel.getTargetsQuery,
    response: { 200: 'TargetsOutputBody', default: 'Error' },
    detail: { tags: ['targets'], summary: 'Get targets', operationId: 'get-targets' },
  })
  .get('/targets/metadata', ({ query }) => { throw new Error('Not implemented') }, {
    query: TargetsModel.getTargetsMetadataQuery,
    response: { 200: 'TargetMetadataOutputBody', default: 'Error' },
    detail: {
      tags: ['targets'],
      summary: 'Get targets metadata',
      operationId: 'get-targets-metadata',
    },
  })
  .get('/targets/relabel_steps', ({ query }) => { throw new Error('Not implemented') }, {
    query: TargetsModel.getTargetsRelabelStepsQuery,
    response: { 200: 'TargetRelabelStepsOutputBody', default: 'Error' },
    detail: {
      tags: ['targets'],
      summary: 'Get targets relabel steps',
      operationId: 'get-targets-relabel-steps',
    },
  })
