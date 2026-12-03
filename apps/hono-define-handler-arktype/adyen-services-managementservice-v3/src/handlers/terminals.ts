import { Hono } from 'hono'
import {
  getTerminalsHandler,
  postTerminalsScheduleActionsHandler,
  postTerminalsTerminalIdReassignHandler,
  getTerminalsTerminalIdTerminalLogosHandler,
  patchTerminalsTerminalIdTerminalLogosHandler,
  getTerminalsTerminalIdTerminalSettingsHandler,
  patchTerminalsTerminalIdTerminalSettingsHandler,
  postTerminalsTerminalIdTerminalThemesUnapplyHandler,
  postTerminalsTerminalIdTerminalThemesIdApplyHandler,
} from '../routes'

export const terminalsHandler = new Hono()
  .get(
    '/terminals',
    getTerminalsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/terminals/scheduleActions',
    postTerminalsScheduleActionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/terminals/:terminalId/reassign',
    postTerminalsTerminalIdReassignHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/terminals/:terminalId/terminalLogos',
    getTerminalsTerminalIdTerminalLogosHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/terminals/:terminalId/terminalLogos',
    patchTerminalsTerminalIdTerminalLogosHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/terminals/:terminalId/terminalSettings',
    getTerminalsTerminalIdTerminalSettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/terminals/:terminalId/terminalSettings',
    patchTerminalsTerminalIdTerminalSettingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/terminals/:terminalId/terminalThemes/unapply',
    postTerminalsTerminalIdTerminalThemesUnapplyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/terminals/:terminalId/terminalThemes/:id/apply',
    postTerminalsTerminalIdTerminalThemesIdApplyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
