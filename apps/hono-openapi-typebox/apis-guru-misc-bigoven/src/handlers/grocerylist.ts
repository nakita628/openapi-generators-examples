import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  API2ControllersWebAPIGroceryListControllerDepartmentModelSchema,
  API2ControllersWebAPIGroceryListControllerPostGroceryListAddLineRequestSchema,
  API2ControllersWebAPIGroceryListControllerPostGroceryListRecipeRequestSchema,
  API2ControllersWebAPIGroceryListControllerPostGroceryListSyncRequestSchema,
  API2ControllersWebAPIGroceryListControllerPostToGroceryListRecipeRequestSchema,
  API2ControllersWebAPIGroceryListControllerUpdateItemByGuidRequestSchema,
  API2GroceryListDepartmentResultSchema,
  BigOvenModelAPI2GroceryListSchema,
  BigOvenModelShoppingListLineSchema,
  SystemObjectSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const grocerylistHandler = new Hono()
  .get(
    '/grocerylist',
    describeRoute({
      deprecated: false,
      operationId: 'GroceryList_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BigOvenModelAPI2GroceryListSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(BigOvenModelAPI2GroceryListSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(BigOvenModelAPI2GroceryListSchema)),
            },
            'text/xml': { schema: resolver(toStandardSchemaV1(BigOvenModelAPI2GroceryListSchema)) },
          },
          description: 'OK',
        },
      },
      summary: "Get the user's grocery list.  User is determined by Basic Authentication.",
      tags: ['GroceryList'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/grocerylist',
    describeRoute({
      deprecated: false,
      operationId: 'GroceryList_Delete',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SystemObjectSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(SystemObjectSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(SystemObjectSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(SystemObjectSchema)) },
          },
          description: 'OK',
        },
      },
      summary:
        'Delete all the items on a grocery list; faster operation than a sync with deleted items.',
      tags: ['GroceryList'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/grocerylist/clearcheckedlines',
    describeRoute({
      deprecated: false,
      operationId: 'GroceryList_GroceryListRemoveMarkedItems',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BigOvenModelAPI2GroceryListSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(BigOvenModelAPI2GroceryListSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(BigOvenModelAPI2GroceryListSchema)),
            },
            'text/xml': { schema: resolver(toStandardSchemaV1(BigOvenModelAPI2GroceryListSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Clears the checked lines.',
      tags: ['GroceryList'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/grocerylist/department',
    describeRoute({
      deprecated: false,
      operationId: 'GroceryList_Department',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(API2GroceryListDepartmentResultSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(API2GroceryListDepartmentResultSchema)),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(API2GroceryListDepartmentResultSchema)),
              ),
            },
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(API2GroceryListDepartmentResultSchema)),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Departmentalize a list of strings -- used for ad-hoc grocery list item addition',
      tags: ['GroceryList'],
    }),
    validator(
      'json',
      toStandardSchemaV1(API2ControllersWebAPIGroceryListControllerDepartmentModelSchema),
    ),
    validator(
      'form',
      toStandardSchemaV1(API2ControllersWebAPIGroceryListControllerDepartmentModelSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/grocerylist/item',
    describeRoute({
      deprecated: false,
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BigOvenModelShoppingListLineSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(BigOvenModelShoppingListLineSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(BigOvenModelShoppingListLineSchema)),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(BigOvenModelShoppingListLineSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Add a single line item to the grocery list',
      tags: ['GroceryList'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        API2ControllersWebAPIGroceryListControllerPostToGroceryListRecipeRequestSchema,
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        API2ControllersWebAPIGroceryListControllerPostToGroceryListRecipeRequestSchema,
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/grocerylist/item/:guid',
    describeRoute({
      deprecated: false,
      operationId: 'GroceryList_GroceryListItemGuid',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SystemObjectSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(SystemObjectSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(SystemObjectSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(SystemObjectSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Update a grocery item by GUID',
      tags: ['GroceryList'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ guid: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(API2ControllersWebAPIGroceryListControllerUpdateItemByGuidRequestSchema),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            department: Type.Optional(Type.String({ description: 'Gets or sets the department.' })),
            guid: Type.Optional(
              Type.String({ description: 'Gets or sets the unique identifier.' }),
            ),
            ischecked: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            name: Type.Optional(Type.String({ description: 'Gets or sets the name.' })),
            notes: Type.Optional(Type.String({ description: 'Gets or sets the notes.' })),
            quantity: Type.Optional(Type.String({ description: 'Gets or sets the quantity.' })),
            unit: Type.Optional(Type.String({ description: 'Gets or sets the unit.' })),
          },
          { description: '' },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/grocerylist/item/:guid',
    describeRoute({
      deprecated: false,
      operationId: 'GroceryList_DeleteItemByGuid',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SystemObjectSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(SystemObjectSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(SystemObjectSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(SystemObjectSchema)) },
          },
          description: 'OK',
        },
      },
      summary: '/grocerylist/item/{guid}  DELETE will delete this item assuming you own it.',
      tags: ['GroceryList'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ guid: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/grocerylist/line',
    describeRoute({
      deprecated: false,
      operationId: 'GroceryList_Post',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BigOvenModelShoppingListLineSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(BigOvenModelShoppingListLineSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(BigOvenModelShoppingListLineSchema)),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(BigOvenModelShoppingListLineSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Add a single line item to the grocery list',
      tags: ['GroceryList'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        API2ControllersWebAPIGroceryListControllerPostGroceryListAddLineRequestSchema,
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        API2ControllersWebAPIGroceryListControllerPostGroceryListAddLineRequestSchema,
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/grocerylist/recipe',
    describeRoute({
      deprecated: false,
      operationId: 'GroceryList_AddRecipe',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SystemObjectSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(SystemObjectSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(SystemObjectSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(SystemObjectSchema)) },
          },
          description: 'OK',
        },
      },
      summary:
        'Add a Recipe to the grocery list.  In the request data, pass in recipeId, scale (scale=1.0 says to keep the recipe the same size as originally posted), markAsPending (true/false) to indicate that\r\n            the lines in the recipe should be marked in a "pending" (unconfirmed by user) state.',
      tags: ['GroceryList'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        API2ControllersWebAPIGroceryListControllerPostGroceryListRecipeRequestSchema,
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            markAsPending: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            recipeId: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            scale: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          },
          { description: '' },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/grocerylist/sync',
    describeRoute({
      deprecated: false,
      operationId: 'GroceryList_PostGroceryListSync',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SystemObjectSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(SystemObjectSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(SystemObjectSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(SystemObjectSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Synchronize the grocery list.  Call this with a POST to /grocerylist/sync',
      tags: ['GroceryList'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        API2ControllersWebAPIGroceryListControllerPostGroceryListSyncRequestSchema,
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            list: Type.Optional(
              Type.Object({
                Items: Type.Optional(
                  Type.Array(
                    Type.Object({
                      BigOvenObject: Type.Optional(Type.String()),
                      CreationDate: Type.Optional(Type.String({ format: 'date-time' })),
                      Department: Type.Optional(Type.String()),
                      DisplayQuantity: Type.Optional(Type.String()),
                      GUID: Type.Optional(Type.String()),
                      IsChecked: Type.Optional(
                        Codec(
                          Type.String({
                            pattern:
                              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                          }),
                        )
                          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                          .Encode((value) => (value ? 'true' : 'false')),
                      ),
                      ItemID: Type.Optional(
                        Codec(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                      ),
                      LastModified: Type.Optional(Type.String({ format: 'date-time' })),
                      LocalStatus: Type.Optional(Type.String()),
                      Name: Type.Optional(Type.String()),
                      Notes: Type.Optional(Type.String()),
                      RecipeID: Type.Optional(
                        Codec(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                      ),
                      ThirdPartyURL: Type.Optional(Type.String()),
                    }),
                  ),
                ),
                LastModified: Type.Optional(Type.String({ format: 'date-time' })),
                Recipes: Type.Optional(
                  Type.Array(
                    Type.Object({
                      BookmarkURL: Type.Optional(Type.String()),
                      Category: Type.Optional(Type.String()),
                      CreationDate: Type.Optional(Type.String({ format: 'date-time' })),
                      Cuisine: Type.Optional(Type.String()),
                      HasVideos: Type.Optional(
                        Codec(
                          Type.String({
                            pattern:
                              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                          }),
                        )
                          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                          .Encode((value) => (value ? 'true' : 'false')),
                      ),
                      HeroPhotoUrl: Type.Optional(Type.String()),
                      HideFromPublicSearch: Type.Optional(
                        Codec(
                          Type.String({
                            pattern:
                              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                          }),
                        )
                          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                          .Encode((value) => (value ? 'true' : 'false')),
                      ),
                      ImageURL: Type.Optional(Type.String()),
                      ImageURL120: Type.Optional(Type.String()),
                      IsBookmark: Type.Optional(
                        Codec(
                          Type.String({
                            pattern:
                              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                          }),
                        )
                          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                          .Encode((value) => (value ? 'true' : 'false')),
                      ),
                      IsPrivate: Type.Optional(
                        Codec(
                          Type.String({
                            pattern:
                              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                          }),
                        )
                          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                          .Encode((value) => (value ? 'true' : 'false')),
                      ),
                      MaxImageSquare: Type.Optional(
                        Codec(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                      ),
                      Microcategory: Type.Optional(Type.String()),
                      Poster: Type.Optional(
                        Type.Object({
                          FirstName: Type.Optional(Type.String()),
                          ImageUrl48: Type.Optional(Type.String()),
                          IsKitchenHelper: Type.Optional(
                            Codec(
                              Type.String({
                                pattern:
                                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                              }),
                            )
                              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                              .Encode((value) => (value ? 'true' : 'false')),
                          ),
                          IsPremium: Type.Optional(
                            Codec(
                              Type.String({
                                pattern:
                                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                              }),
                            )
                              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                              .Encode((value) => (value ? 'true' : 'false')),
                          ),
                          IsUsingRecurly: Type.Optional(
                            Codec(
                              Type.String({
                                pattern:
                                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                              }),
                            )
                              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                              .Encode((value) => (value ? 'true' : 'false')),
                          ),
                          LastName: Type.Optional(Type.String()),
                          MemberSince: Type.Optional(Type.String({ format: 'date-time' })),
                          PhotoUrl: Type.Optional(Type.String()),
                          PhotoUrl48: Type.Optional(Type.String({ readOnly: true })),
                          PremiumExpiryDate: Type.Optional(Type.String({ format: 'date-time' })),
                          UserID: Type.Optional(
                            Codec(
                              Type.Refine(
                                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                (value) => Number.isSafeInteger(Number(value)),
                                () => 'must be a safe integer',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                          ),
                          UserName: Type.Optional(Type.String()),
                          WebUrl: Type.Optional(Type.String({ readOnly: true })),
                        }),
                      ),
                      QualityScore: Type.Optional(
                        Codec(
                          Type.Refine(
                            Type.String({
                              pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                            }),
                            (value) => Number.isFinite(Number(value)),
                            () => 'must be a finite number',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                      ),
                      RecipeID: Type.Optional(
                        Codec(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                      ),
                      ReviewCount: Type.Optional(
                        Codec(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                      ),
                      StarRating: Type.Optional(
                        Codec(
                          Type.Refine(
                            Type.String({
                              pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                            }),
                            (value) => Number.isFinite(Number(value)),
                            () => 'must be a finite number',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                      ),
                      StarRatingIMG: Type.Optional(Type.String()),
                      Subcategory: Type.Optional(Type.String()),
                      Title: Type.Optional(Type.String()),
                      TotalTries: Type.Optional(
                        Codec(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                      ),
                      WebURL: Type.Optional(Type.String()),
                      YieldNumber: Type.Optional(
                        Codec(
                          Type.Refine(
                            Type.String({
                              pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                            }),
                            (value) => Number.isFinite(Number(value)),
                            () => 'must be a finite number',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                      ),
                    }),
                  ),
                ),
                VersionGuid: Type.Optional(Type.String()),
              }),
            ),
            since: Type.Optional(Type.String({ description: 'Gets or sets the since.' })),
          },
          { description: '' },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
