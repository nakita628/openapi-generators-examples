import { Hono } from 'hono'
import {
  getTeammatesHandler,
  postTeammatesHandler,
  getTeammatesPendingHandler,
  deleteTeammatesPendingTokenHandler,
  postTeammatesPendingTokenResendHandler,
  getTeammatesUsernameHandler,
  deleteTeammatesUsernameHandler,
  patchTeammatesUsernameHandler,
} from '../routes'

export const teammatesHandler = new Hono()
  .get(
    '/teammates',
    getTeammatesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/teammates',
    postTeammatesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/teammates/pending',
    getTeammatesPendingHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/teammates/pending/:token',
    deleteTeammatesPendingTokenHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/teammates/pending/:token/resend',
    postTeammatesPendingTokenResendHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/teammates/:username',
    getTeammatesUsernameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/teammates/:username',
    deleteTeammatesUsernameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/teammates/:username',
    patchTeammatesUsernameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
