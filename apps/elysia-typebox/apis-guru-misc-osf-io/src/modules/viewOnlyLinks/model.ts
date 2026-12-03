import { t, type UnwrapSchema } from 'elysia'

export const ViewOnlyLinksModel = {
  view_only_links_readParams: t.Object({ link_id: t.String() }),
  view_only_links_node_listParams: t.Object({ link_id: t.String() }),
} as const

export type ViewOnlyLinksModel = {
  [k in keyof typeof ViewOnlyLinksModel]: UnwrapSchema<(typeof ViewOnlyLinksModel)[k]>
}
