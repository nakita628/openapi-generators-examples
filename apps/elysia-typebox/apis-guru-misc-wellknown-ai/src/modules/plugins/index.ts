import { Elysia, t } from 'elysia'
import { PluginsModel } from './model'

export const plugins = new Elysia().get('/plugins', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: ['Plugins'],
    summary: 'List all the Wellknown AI Plugins.',
    description: 'List all the Wellknown AI Plugins. Returns ai-plugin.json objects in an array',
    operationId: 'getProvider',
  },
})
