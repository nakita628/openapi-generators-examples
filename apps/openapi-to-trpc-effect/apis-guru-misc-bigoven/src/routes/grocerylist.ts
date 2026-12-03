import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  API2ControllersWebAPIGroceryListControllerDepartmentModelSchema,
  API2ControllersWebAPIGroceryListControllerPostGroceryListAddLineRequestSchema,
  API2ControllersWebAPIGroceryListControllerPostGroceryListRecipeRequestSchema,
  API2ControllersWebAPIGroceryListControllerPostGroceryListSyncRequestSchema,
  API2ControllersWebAPIGroceryListControllerPostToGroceryListRecipeRequestSchema,
  API2GroceryListDepartmentResultSchema,
  BigOvenModelAPI2GroceryListSchema,
  BigOvenModelShoppingListLineSchema,
  SystemObjectSchema,
} from '../components'

const t = initTRPC.create()

export const grocerylistRouter = t.router({
  getGrocerylist: t.procedure
    .output(Schema.toStandardSchemaV1(BigOvenModelAPI2GroceryListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGrocerylist: t.procedure
    .output(Schema.toStandardSchemaV1(SystemObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGrocerylistClearcheckedlines: t.procedure
    .output(Schema.toStandardSchemaV1(BigOvenModelAPI2GroceryListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGrocerylistDepartment: t.procedure
    .input(
      Schema.toStandardSchemaV1(API2ControllersWebAPIGroceryListControllerDepartmentModelSchema),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(API2GroceryListDepartmentResultSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGrocerylistItem: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        API2ControllersWebAPIGroceryListControllerPostToGroceryListRecipeRequestSchema,
      ),
    )
    .output(Schema.toStandardSchemaV1(BigOvenModelShoppingListLineSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGrocerylistItemGuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          guid: Schema.String,
          department: Schema.optionalKey(
            Schema.String.annotate({ description: 'Gets or sets the department.' }),
          ),
          ischecked: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Gets or sets the ischecked.' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Gets or sets the name.' }),
          ),
          notes: Schema.optionalKey(
            Schema.String.annotate({ description: 'Gets or sets the notes.' }),
          ),
          quantity: Schema.optionalKey(
            Schema.String.annotate({ description: 'Gets or sets the quantity.' }),
          ),
          unit: Schema.optionalKey(
            Schema.String.annotate({ description: 'Gets or sets the unit.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SystemObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGrocerylistItemGuid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ guid: Schema.String })))
    .output(Schema.toStandardSchemaV1(SystemObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGrocerylistLine: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        API2ControllersWebAPIGroceryListControllerPostGroceryListAddLineRequestSchema,
      ),
    )
    .output(Schema.toStandardSchemaV1(BigOvenModelShoppingListLineSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGrocerylistRecipe: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        API2ControllersWebAPIGroceryListControllerPostGroceryListRecipeRequestSchema,
      ),
    )
    .output(Schema.toStandardSchemaV1(SystemObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGrocerylistSync: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        API2ControllersWebAPIGroceryListControllerPostGroceryListSyncRequestSchema,
      ),
    )
    .output(Schema.toStandardSchemaV1(SystemObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
