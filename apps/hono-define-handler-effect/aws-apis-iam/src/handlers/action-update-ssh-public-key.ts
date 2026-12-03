import { Hono } from 'hono'
import { getActionUpdateSSHPublicKeyHandler, postActionUpdateSSHPublicKeyHandler } from '../routes'

export const actionUpdateSshPublicKeyHandler = new Hono()
  .get(
    '/#Action=UpdateSSHPublicKey',
    getActionUpdateSSHPublicKeyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=UpdateSSHPublicKey',
    postActionUpdateSSHPublicKeyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
