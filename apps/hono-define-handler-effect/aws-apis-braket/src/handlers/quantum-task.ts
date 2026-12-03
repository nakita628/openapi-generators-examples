import { Hono } from 'hono'
import {
  putQuantumTaskQuantumTaskArnCancelHandler,
  postQuantumTaskHandler,
  getQuantumTaskQuantumTaskArnHandler,
} from '../routes'

export const quantumTaskHandler = new Hono()
  .put(
    '/quantum-task/:quantumTaskArn/cancel',
    putQuantumTaskQuantumTaskArnCancelHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/quantum-task',
    postQuantumTaskHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/quantum-task/:quantumTaskArn',
    getQuantumTaskQuantumTaskArnHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
