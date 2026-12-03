import { t, type UnwrapSchema } from 'elysia'

export const ScrapersModel = {
  GetScrapersQuery: t.Object({
    name: t.Optional(t.String()),
    id: t.Optional(t.Array(t.String())),
    orgID: t.Optional(t.String()),
    org: t.Optional(t.String()),
  }),
  GetScrapersHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  PostScrapersHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  GetScrapersIDParams: t.Object({ scraperTargetID: t.String() }),
  GetScrapersIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  DeleteScrapersIDParams: t.Object({ scraperTargetID: t.String() }),
  DeleteScrapersIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  PatchScrapersIDParams: t.Object({ scraperTargetID: t.String() }),
  PatchScrapersIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  GetScrapersIDLabelsParams: t.Object({ scraperTargetID: t.String() }),
  GetScrapersIDLabelsHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  PostScrapersIDLabelsParams: t.Object({ scraperTargetID: t.String() }),
  PostScrapersIDLabelsHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  DeleteScrapersIDLabelsIDParams: t.Object({ scraperTargetID: t.String(), labelID: t.String() }),
  DeleteScrapersIDLabelsIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  GetScrapersIDMembersParams: t.Object({ scraperTargetID: t.String() }),
  GetScrapersIDMembersHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  PostScrapersIDMembersParams: t.Object({ scraperTargetID: t.String() }),
  PostScrapersIDMembersHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  DeleteScrapersIDMembersIDParams: t.Object({ userID: t.String(), scraperTargetID: t.String() }),
  DeleteScrapersIDMembersIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  GetScrapersIDOwnersParams: t.Object({ scraperTargetID: t.String() }),
  GetScrapersIDOwnersHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  PostScrapersIDOwnersParams: t.Object({ scraperTargetID: t.String() }),
  PostScrapersIDOwnersHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  DeleteScrapersIDOwnersIDParams: t.Object({ userID: t.String(), scraperTargetID: t.String() }),
  DeleteScrapersIDOwnersIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
} as const

export type ScrapersModel = {
  [k in keyof typeof ScrapersModel]: UnwrapSchema<(typeof ScrapersModel)[k]>
}
