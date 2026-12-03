import { Hono } from 'hono'
import {
  getV1InlineScriptTagsJsonHandler,
  postV1InlineScriptTagsJsonHandler,
  getV1InlineScriptTagsInlineScriptTagIdJsonHandler,
  putV1InlineScriptTagsInlineScriptTagIdJsonHandler,
  deleteV1InlineScriptTagsInlineScriptTagIdJsonHandler,
  getV1ScriptTagsJsonHandler,
  postV1ScriptTagsJsonHandler,
  getV1ScriptTagsScriptTagIdJsonHandler,
  putV1ScriptTagsScriptTagIdJsonHandler,
  deleteV1ScriptTagsScriptTagIdJsonHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/inline_script_tags.json',
    getV1InlineScriptTagsJsonHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/inline_script_tags.json',
    postV1InlineScriptTagsJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/inline_script_tags/:inlineScriptTagId.json',
    getV1InlineScriptTagsInlineScriptTagIdJsonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/inline_script_tags/:inlineScriptTagId.json',
    putV1InlineScriptTagsInlineScriptTagIdJsonHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/inline_script_tags/:inlineScriptTagId.json',
    deleteV1InlineScriptTagsInlineScriptTagIdJsonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/script_tags.json',
    getV1ScriptTagsJsonHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/script_tags.json',
    postV1ScriptTagsJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/script_tags/:scriptTagId.json',
    getV1ScriptTagsScriptTagIdJsonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/script_tags/:scriptTagId.json',
    putV1ScriptTagsScriptTagIdJsonHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/script_tags/:scriptTagId.json',
    deleteV1ScriptTagsScriptTagIdJsonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
