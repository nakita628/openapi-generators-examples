import { Hono } from 'hono'

export const vmPowerButtonHandler = new Hono().put('/vm.power-button', (c) => { throw new Error('Not implemented') })
