import { Hono } from 'hono'
import {
  getTextStructureFindFieldStructureHandler,
  getTextStructureFindMessageStructureHandler,
  postTextStructureFindMessageStructureHandler,
  postTextStructureFindStructureHandler,
  getTextStructureTestGrokPatternHandler,
  postTextStructureTestGrokPatternHandler,
} from '../routes'

export const textStructureHandler = new Hono()
  .get(
    '/_text_structure/find_field_structure',
    getTextStructureFindFieldStructureHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_text_structure/find_message_structure',
    getTextStructureFindMessageStructureHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_text_structure/find_message_structure',
    postTextStructureFindMessageStructureHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_text_structure/find_structure',
    postTextStructureFindStructureHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_text_structure/test_grok_pattern',
    getTextStructureTestGrokPatternHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_text_structure/test_grok_pattern',
    postTextStructureTestGrokPatternHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
