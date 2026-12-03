import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ChildObjectsSchema,
  OoxmlDTOSchema,
  TableBordersSchema,
  TableCellsSchema,
  TableColumnsSchema,
  TableRowsSchema,
  TableTableDataDTOSchema,
  TableTablesDetailsSchema,
  TableTablesSchema,
} from '../components'

const t = initTRPC.create()

export const TablesRouter = t.router({
  getTablesBordersId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(TableBordersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTablesCellsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(TableCellsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTablesChildObjectsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(type(ChildObjectsSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTablesColumnsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(TableColumnsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTablesDetailsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(TableTablesDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTablesOpenOfficeXmlId: t.procedure
    .input(type({ id: 'string.uuid', 'updated?': 'boolean' }))
    .output(OoxmlDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTablesOpenOfficeXmlId: t.procedure
    .input(type({ id: 'string', 'openOfficeXml?': 'string | null', 'type?': 'string | null' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTablesRowsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(TableRowsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTablesSvgId: t.procedure
    .input(type({ id: 'string.uuid', 'use_cache?': 'boolean' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTablesTableUpdateId: t.procedure
    .input(type({ id: type('string.uuid').describe('') }))
    .output(TableTableDataDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTablesTableUpdateId: t.procedure
    .input(type({ id: 'string', 'tableData?': 'string[][] | null', 'tableId?': 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTablesId: t.procedure
    .input(type({ id: type('string.uuid').describe('An Id of the respository DTO elemennt') }))
    .output(TableTablesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
