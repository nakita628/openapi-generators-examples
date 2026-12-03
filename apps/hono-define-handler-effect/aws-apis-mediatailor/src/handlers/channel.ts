import { Hono } from 'hono'
import {
  getChannelChannelNameHandler,
  putChannelChannelNameHandler,
  postChannelChannelNameHandler,
  deleteChannelChannelNameHandler,
  getChannelChannelNameProgramProgramNameHandler,
  putChannelChannelNameProgramProgramNameHandler,
  postChannelChannelNameProgramProgramNameHandler,
  deleteChannelChannelNameProgramProgramNameHandler,
  getChannelChannelNamePolicyHandler,
  putChannelChannelNamePolicyHandler,
  deleteChannelChannelNamePolicyHandler,
  getChannelChannelNameScheduleHandler,
  putChannelChannelNameStartHandler,
  putChannelChannelNameStopHandler,
} from '../routes'

export const channelHandler = new Hono()
  .get(
    '/channel/:ChannelName',
    getChannelChannelNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/channel/:ChannelName',
    putChannelChannelNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/channel/:ChannelName',
    postChannelChannelNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/channel/:ChannelName',
    deleteChannelChannelNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/channel/:ChannelName/program/:ProgramName',
    getChannelChannelNameProgramProgramNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/channel/:ChannelName/program/:ProgramName',
    putChannelChannelNameProgramProgramNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/channel/:ChannelName/program/:ProgramName',
    postChannelChannelNameProgramProgramNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/channel/:ChannelName/program/:ProgramName',
    deleteChannelChannelNameProgramProgramNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/channel/:ChannelName/policy',
    getChannelChannelNamePolicyHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/channel/:ChannelName/policy',
    putChannelChannelNamePolicyHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/channel/:ChannelName/policy',
    deleteChannelChannelNamePolicyHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/channel/:ChannelName/schedule',
    getChannelChannelNameScheduleHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/channel/:ChannelName/start',
    putChannelChannelNameStartHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/channel/:ChannelName/stop',
    putChannelChannelNameStopHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
