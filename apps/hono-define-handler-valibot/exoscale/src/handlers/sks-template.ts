import { Hono } from 'hono'
import { getSksTemplateKubeVersionVariantHandler } from '../routes'

export const sksTemplateHandler = new Hono().get(
  '/sks-template/:kube-version/:variant',
  getSksTemplateKubeVersionVariantHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
