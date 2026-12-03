import { Hono } from 'hono'

export const openapiYamlHandler = new Hono().get('/openapi.yaml', (c) => { throw new Error('Not implemented') })
