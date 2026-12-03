import { Hono } from 'hono'
import { putVmPowerButtonHandler } from '../routes'

export const vmPowerButtonHandler = new Hono().put(
  '/vm.power-button',
  putVmPowerButtonHandler(async (c) => { throw new Error('Not implemented') }),
)
