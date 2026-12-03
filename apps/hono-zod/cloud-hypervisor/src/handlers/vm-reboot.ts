import { Hono } from 'hono'

export const vmRebootHandler = new Hono().put('/vm.reboot', (c) => { throw new Error('Not implemented') })
