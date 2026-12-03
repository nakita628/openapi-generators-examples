import { Hono } from 'hono'
import { getArtifactsArtifactIdHandler } from '../routes'

export const artifactsHandler = new Hono().get(
  '/artifacts/:artifactId',
  getArtifactsArtifactIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
)
