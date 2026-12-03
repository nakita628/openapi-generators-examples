import { Hono } from 'hono'
import { putVmAddPmemHandler } from '../routes'

export const vmAddPmemHandler = new Hono().put(
  '/vm.add-pmem',
  putVmAddPmemHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
