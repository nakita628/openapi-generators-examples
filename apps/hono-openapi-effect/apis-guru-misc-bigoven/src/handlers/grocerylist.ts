import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
              schema: resolver(Schema.toStandardSchemaV1(BigOvenModelAPI2GroceryListSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(BigOvenModelAPI2GroceryListSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(BigOvenModelAPI2GroceryListSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(BigOvenModelAPI2GroceryListSchema)),
            },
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SystemObjectSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(SystemObjectSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(SystemObjectSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(SystemObjectSchema)) },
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
              schema: resolver(Schema.toStandardSchemaV1(BigOvenModelAPI2GroceryListSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(BigOvenModelAPI2GroceryListSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(BigOvenModelAPI2GroceryListSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(BigOvenModelAPI2GroceryListSchema)),
            },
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
                Schema.toStandardSchemaV1(Schema.Array(API2GroceryListDepartmentResultSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(API2GroceryListDepartmentResultSchema)),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(API2GroceryListDepartmentResultSchema)),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(API2GroceryListDepartmentResultSchema)),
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
      Schema.toStandardSchemaV1(API2ControllersWebAPIGroceryListControllerDepartmentModelSchema),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(API2ControllersWebAPIGroceryListControllerDepartmentModelSchema),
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
              schema: resolver(Schema.toStandardSchemaV1(BigOvenModelShoppingListLineSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(BigOvenModelShoppingListLineSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(BigOvenModelShoppingListLineSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(BigOvenModelShoppingListLineSchema)),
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
      Schema.toStandardSchemaV1(
        API2ControllersWebAPIGroceryListControllerPostToGroceryListRecipeRequestSchema,
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SystemObjectSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(SystemObjectSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(SystemObjectSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(SystemObjectSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Update a grocery item by GUID',
      tags: ['GroceryList'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ guid: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        API2ControllersWebAPIGroceryListControllerUpdateItemByGuidRequestSchema,
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          department: Schema.optionalKey(
            Schema.String.annotate({ description: 'Gets or sets the department.' }),
          ),
          guid: Schema.optionalKey(
            Schema.String.annotate({ description: 'Gets or sets the unique identifier.' }),
          ),
          ischecked: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ description: 'Gets or sets the ischecked.' }),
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
        }).annotate({ description: '' }),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SystemObjectSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(SystemObjectSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(SystemObjectSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(SystemObjectSchema)) },
          },
          description: 'OK',
        },
      },
      summary: '/grocerylist/item/{guid}  DELETE will delete this item assuming you own it.',
      tags: ['GroceryList'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ guid: Schema.String }))),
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
              schema: resolver(Schema.toStandardSchemaV1(BigOvenModelShoppingListLineSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(BigOvenModelShoppingListLineSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(BigOvenModelShoppingListLineSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(BigOvenModelShoppingListLineSchema)),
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
      Schema.toStandardSchemaV1(
        API2ControllersWebAPIGroceryListControllerPostGroceryListAddLineRequestSchema,
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SystemObjectSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(SystemObjectSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(SystemObjectSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(SystemObjectSchema)) },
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
      Schema.toStandardSchemaV1(
        API2ControllersWebAPIGroceryListControllerPostGroceryListRecipeRequestSchema,
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          markAsPending: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ description: 'Gets or sets the mark as pending.' }),
          ),
          recipeId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ description: 'Gets or sets the recipe identifier.' }),
          ),
          scale: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ description: 'Gets or sets the scale.' }),
          ),
        }).annotate({ description: '' }),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SystemObjectSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(SystemObjectSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(SystemObjectSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(SystemObjectSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Synchronize the grocery list.  Call this with a POST to /grocerylist/sync',
      tags: ['GroceryList'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        API2ControllersWebAPIGroceryListControllerPostGroceryListSyncRequestSchema,
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list: Schema.optionalKey(
            Schema.Struct({
              Items: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.Struct({
                        BigOvenObject: Schema.optionalKey(Schema.String),
                        CreationDate: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                        ),
                        Department: Schema.optionalKey(Schema.String),
                        DisplayQuantity: Schema.optionalKey(Schema.String),
                        GUID: Schema.optionalKey(Schema.String),
                        IsChecked: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                            ),
                          ).pipe(
                            Schema.decodeTo(
                              Schema.Boolean,
                              SchemaTransformation.transform({
                                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                encode: (output) => (output ? 'true' : 'false'),
                              }),
                            ),
                          ),
                        ),
                        ItemID: Schema.optionalKey(
                          Schema.BigIntFromString.check(
                            Schema.isBetweenBigInt({
                              minimum: -9223372036854775808n,
                              maximum: 9223372036854775807n,
                            }),
                          ),
                        ),
                        LastModified: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                        ),
                        LocalStatus: Schema.optionalKey(Schema.String),
                        Name: Schema.optionalKey(Schema.String),
                        Notes: Schema.optionalKey(Schema.String),
                        RecipeID: Schema.optionalKey(
                          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .check(Schema.isInt32()),
                        ),
                        ThirdPartyURL: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  ),
                ),
              ),
              LastModified: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              Recipes: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.Struct({
                        BookmarkURL: Schema.optionalKey(Schema.String),
                        Category: Schema.optionalKey(Schema.String),
                        CreationDate: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                        ),
                        Cuisine: Schema.optionalKey(Schema.String),
                        HasVideos: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                            ),
                          ).pipe(
                            Schema.decodeTo(
                              Schema.Boolean,
                              SchemaTransformation.transform({
                                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                encode: (output) => (output ? 'true' : 'false'),
                              }),
                            ),
                          ),
                        ),
                        HeroPhotoUrl: Schema.optionalKey(Schema.String),
                        HideFromPublicSearch: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                            ),
                          ).pipe(
                            Schema.decodeTo(
                              Schema.Boolean,
                              SchemaTransformation.transform({
                                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                encode: (output) => (output ? 'true' : 'false'),
                              }),
                            ),
                          ),
                        ),
                        ImageURL: Schema.optionalKey(Schema.String),
                        ImageURL120: Schema.optionalKey(Schema.String),
                        IsBookmark: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                            ),
                          ).pipe(
                            Schema.decodeTo(
                              Schema.Boolean,
                              SchemaTransformation.transform({
                                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                encode: (output) => (output ? 'true' : 'false'),
                              }),
                            ),
                          ),
                        ),
                        IsPrivate: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                            ),
                          ).pipe(
                            Schema.decodeTo(
                              Schema.Boolean,
                              SchemaTransformation.transform({
                                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                encode: (output) => (output ? 'true' : 'false'),
                              }),
                            ),
                          ),
                        ),
                        MaxImageSquare: Schema.optionalKey(
                          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .check(Schema.isInt32()),
                        ),
                        Microcategory: Schema.optionalKey(Schema.String),
                        Poster: Schema.optionalKey(
                          Schema.Struct({
                            FirstName: Schema.optionalKey(Schema.String),
                            ImageUrl48: Schema.optionalKey(Schema.String),
                            IsKitchenHelper: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isPattern(
                                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                ),
                              ).pipe(
                                Schema.decodeTo(
                                  Schema.Boolean,
                                  SchemaTransformation.transform({
                                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                    encode: (output) => (output ? 'true' : 'false'),
                                  }),
                                ),
                              ),
                            ),
                            IsPremium: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isPattern(
                                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                ),
                              ).pipe(
                                Schema.decodeTo(
                                  Schema.Boolean,
                                  SchemaTransformation.transform({
                                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                    encode: (output) => (output ? 'true' : 'false'),
                                  }),
                                ),
                              ),
                            ),
                            IsUsingRecurly: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isPattern(
                                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                ),
                              ).pipe(
                                Schema.decodeTo(
                                  Schema.Boolean,
                                  SchemaTransformation.transform({
                                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                    encode: (output) => (output ? 'true' : 'false'),
                                  }),
                                ),
                              ),
                            ),
                            LastName: Schema.optionalKey(Schema.String),
                            MemberSince: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isPattern(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ),
                            ),
                            PhotoUrl: Schema.optionalKey(Schema.String),
                            PhotoUrl48: Schema.optionalKey(
                              Schema.String.annotate({ readOnly: true }),
                            ),
                            PremiumExpiryDate: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isPattern(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ),
                            ),
                            UserID: Schema.optionalKey(
                              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                                .pipe(
                                  Schema.decodeTo(
                                    Schema.Finite,
                                    SchemaTransformation.transform({
                                      decode: (input) => Number(input),
                                      encode: (output) => String(output),
                                    }),
                                  ),
                                )
                                .check(Schema.isInt32()),
                            ),
                            UserName: Schema.optionalKey(Schema.String),
                            WebUrl: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
                          }),
                        ),
                        QualityScore: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          ).pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          ),
                        ),
                        RecipeID: Schema.optionalKey(
                          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .check(Schema.isInt32()),
                        ),
                        ReviewCount: Schema.optionalKey(
                          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .check(Schema.isInt32()),
                        ),
                        StarRating: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          ).pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          ),
                        ),
                        StarRatingIMG: Schema.optionalKey(Schema.String),
                        Subcategory: Schema.optionalKey(Schema.String),
                        Title: Schema.optionalKey(Schema.String),
                        TotalTries: Schema.optionalKey(
                          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .check(Schema.isInt32()),
                        ),
                        WebURL: Schema.optionalKey(Schema.String),
                        YieldNumber: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          ).pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          ),
                        ),
                      }),
                    ),
                  ),
                ),
              ),
              VersionGuid: Schema.optionalKey(Schema.String),
            }),
          ),
          since: Schema.optionalKey(
            Schema.String.annotate({ description: 'Gets or sets the since.' }),
          ),
        }).annotate({ description: '' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
