import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  API2ControllersWebAPIImagesControllerRecipePhotosResponseSchema,
  API2ControllersWebAPINoteControllerNoteRequestSchema,
  API2ControllersWebAPIReviewControllerPostReplyReqSchema,
  API2ControllersWebAPIReviewControllerReviewRequestSchema,
  API2ControllersWebAPIReviewControllerReviewRequestLegacySchema,
  API2ModelsRecipesFeedbackDTOSchema,
  API2ResultSchema,
  BigOvenModelAPIImageSchema,
  BigOvenModelAPIRecipeSchema,
  BigOvenModelAPIRecipeNoteSchema,
  BigOvenModelAPIRecipeNoteListSchema,
  BigOvenModelAPIReplySchema,
  BigOvenModelAPIReviewSchema,
  BigOvenModelAPI2RecipeSchema,
  BigOvenModelAPI2RecipeNoteSchema,
  BigOvenModelAPI2RecipeSearchResultSchema,
  BigOvenModelRecipeCategorySchema,
  BigOvenModelRecipeInfoTinySchema,
  BigOvenResultSchema,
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

export const recipeHandler = new Hono()
  .put(
    '/recipe',
    describeRoute({
      deprecated: false,
      operationId: 'Recipe_Put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BigOvenModelAPIRecipeSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(BigOvenModelAPIRecipeSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(BigOvenModelAPIRecipeSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(BigOvenModelAPIRecipeSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Update a recipe',
      tags: ['Recipe'],
    }),
    validator('json', toStandardSchemaV1(BigOvenModelAPIRecipeSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          ActiveMinutes: Type.Optional(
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
          AdTags: Type.Optional(Type.String()),
          AdminBoost: Type.Optional(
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
          AllCategoriesText: Type.Optional(Type.String()),
          BookmarkImageURL: Type.Optional(Type.String()),
          BookmarkSiteLogo: Type.Optional(Type.String()),
          BookmarkURL: Type.Optional(Type.String()),
          Category: Type.Optional(Type.String()),
          Collection: Type.Optional(Type.String()),
          CollectionID: Type.Optional(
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
          CreationDate: Type.Optional(Type.String({ format: 'date-time' })),
          Cuisine: Type.Optional(Type.String()),
          Description: Type.Optional(Type.String()),
          FavoriteCount: Type.Optional(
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
          HeroPhotoUrl: Type.Optional(Type.String()),
          ImageSquares: Type.Optional(
            Type.Array(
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
          ),
          ImageURL: Type.Optional(Type.String()),
          Ingredients: Type.Optional(
            Type.Array(
              Type.Object({
                DisplayIndex: Type.Optional(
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
                DisplayQuantity: Type.Optional(Type.String()),
                HTMLName: Type.Optional(Type.String()),
                IngredientID: Type.Optional(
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
                IngredientInfo: Type.Optional(
                  Type.Object({
                    Department: Type.Optional(Type.String()),
                    MasterIngredientID: Type.Optional(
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
                    Name: Type.Optional(Type.String()),
                    UsuallyOnHand: Type.Optional(
                      Codec(
                        Type.String({
                          pattern:
                            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                        }),
                      )
                        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                        .Encode((value) => (value ? 'true' : 'false')),
                    ),
                  }),
                ),
                IsHeading: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                IsLinked: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                MetricDisplayQuantity: Type.Optional(Type.String()),
                MetricQuantity: Type.Optional(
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
                MetricUnit: Type.Optional(Type.String()),
                Name: Type.Optional(Type.String()),
                PreparationNotes: Type.Optional(Type.String()),
                Quantity: Type.Optional(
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
                Unit: Type.Optional(Type.String()),
              }),
            ),
          ),
          IngredientsTextBlock: Type.Optional(Type.String()),
          Instructions: Type.Optional(Type.String()),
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
          IsRecipeScan: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          IsSponsored: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          LastModified: Type.Optional(Type.String({ format: 'date-time' })),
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
          MedalCount: Type.Optional(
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
          MenuCount: Type.Optional(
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
          NotesCount: Type.Optional(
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
          NutritionInfo: Type.Optional(
            Type.Object({
              CaloriesFromFat: Type.Optional(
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
              Cholesterol: Type.Optional(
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
              CholesterolPct: Type.Optional(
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
              DietaryFiber: Type.Optional(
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
              DietaryFiberPct: Type.Optional(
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
              MonoFat: Type.Optional(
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
              PolyFat: Type.Optional(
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
              Potassium: Type.Optional(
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
              PotassiumPct: Type.Optional(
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
              Protein: Type.Optional(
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
              ProteinPct: Type.Optional(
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
              SatFat: Type.Optional(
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
              SatFatPct: Type.Optional(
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
              SingularYieldUnit: Type.Optional(Type.String()),
              Sodium: Type.Optional(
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
              SodiumPct: Type.Optional(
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
              Sugar: Type.Optional(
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
              TotalCalories: Type.Optional(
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
              TotalCarbs: Type.Optional(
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
              TotalCarbsPct: Type.Optional(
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
              TotalFat: Type.Optional(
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
              TotalFatPct: Type.Optional(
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
              TransFat: Type.Optional(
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
            }),
          ),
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
          PrimaryIngredient: Type.Optional(Type.String()),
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
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          Subcategory: Type.Optional(Type.String()),
          Title: Type.Optional(Type.String()),
          TotalMinutes: Type.Optional(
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
          VariantOfRecipeID: Type.Optional(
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
          VerifiedByClass: Type.Optional(Type.String()),
          VerifiedDateTime: Type.Optional(Type.String({ format: 'date-time' })),
          WebURL: Type.Optional(Type.String()),
          YieldNumber: Type.Optional(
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
          YieldUnit: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/recipe',
    describeRoute({
      deprecated: false,
      operationId: 'Recipe_Post',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BigOvenModelAPIRecipeSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(BigOvenModelAPIRecipeSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(BigOvenModelAPIRecipeSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(BigOvenModelAPIRecipeSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Add a new recipe',
      tags: ['Recipe'],
    }),
    validator('json', toStandardSchemaV1(BigOvenModelAPIRecipeSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          ActiveMinutes: Type.Optional(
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
          AdTags: Type.Optional(Type.String()),
          AdminBoost: Type.Optional(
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
          AllCategoriesText: Type.Optional(Type.String()),
          BookmarkImageURL: Type.Optional(Type.String()),
          BookmarkSiteLogo: Type.Optional(Type.String()),
          BookmarkURL: Type.Optional(Type.String()),
          Category: Type.Optional(Type.String()),
          Collection: Type.Optional(Type.String()),
          CollectionID: Type.Optional(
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
          CreationDate: Type.Optional(Type.String({ format: 'date-time' })),
          Cuisine: Type.Optional(Type.String()),
          Description: Type.Optional(Type.String()),
          FavoriteCount: Type.Optional(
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
          HeroPhotoUrl: Type.Optional(Type.String()),
          ImageSquares: Type.Optional(
            Type.Array(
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
          ),
          ImageURL: Type.Optional(Type.String()),
          Ingredients: Type.Optional(
            Type.Array(
              Type.Object({
                DisplayIndex: Type.Optional(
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
                DisplayQuantity: Type.Optional(Type.String()),
                HTMLName: Type.Optional(Type.String()),
                IngredientID: Type.Optional(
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
                IngredientInfo: Type.Optional(
                  Type.Object({
                    Department: Type.Optional(Type.String()),
                    MasterIngredientID: Type.Optional(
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
                    Name: Type.Optional(Type.String()),
                    UsuallyOnHand: Type.Optional(
                      Codec(
                        Type.String({
                          pattern:
                            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                        }),
                      )
                        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                        .Encode((value) => (value ? 'true' : 'false')),
                    ),
                  }),
                ),
                IsHeading: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                IsLinked: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                MetricDisplayQuantity: Type.Optional(Type.String()),
                MetricQuantity: Type.Optional(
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
                MetricUnit: Type.Optional(Type.String()),
                Name: Type.Optional(Type.String()),
                PreparationNotes: Type.Optional(Type.String()),
                Quantity: Type.Optional(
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
                Unit: Type.Optional(Type.String()),
              }),
            ),
          ),
          IngredientsTextBlock: Type.Optional(Type.String()),
          Instructions: Type.Optional(Type.String()),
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
          IsRecipeScan: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          IsSponsored: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          LastModified: Type.Optional(Type.String({ format: 'date-time' })),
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
          MedalCount: Type.Optional(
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
          MenuCount: Type.Optional(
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
          NotesCount: Type.Optional(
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
          NutritionInfo: Type.Optional(
            Type.Object({
              CaloriesFromFat: Type.Optional(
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
              Cholesterol: Type.Optional(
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
              CholesterolPct: Type.Optional(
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
              DietaryFiber: Type.Optional(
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
              DietaryFiberPct: Type.Optional(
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
              MonoFat: Type.Optional(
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
              PolyFat: Type.Optional(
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
              Potassium: Type.Optional(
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
              PotassiumPct: Type.Optional(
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
              Protein: Type.Optional(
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
              ProteinPct: Type.Optional(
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
              SatFat: Type.Optional(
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
              SatFatPct: Type.Optional(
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
              SingularYieldUnit: Type.Optional(Type.String()),
              Sodium: Type.Optional(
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
              SodiumPct: Type.Optional(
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
              Sugar: Type.Optional(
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
              TotalCalories: Type.Optional(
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
              TotalCarbs: Type.Optional(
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
              TotalCarbsPct: Type.Optional(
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
              TotalFat: Type.Optional(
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
              TotalFatPct: Type.Optional(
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
              TransFat: Type.Optional(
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
            }),
          ),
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
          PrimaryIngredient: Type.Optional(Type.String()),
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
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          Subcategory: Type.Optional(Type.String()),
          Title: Type.Optional(Type.String()),
          TotalMinutes: Type.Optional(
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
          VariantOfRecipeID: Type.Optional(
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
          VerifiedByClass: Type.Optional(Type.String()),
          VerifiedDateTime: Type.Optional(Type.String({ format: 'date-time' })),
          WebURL: Type.Optional(Type.String()),
          YieldNumber: Type.Optional(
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
          YieldUnit: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipe/autocomplete',
    describeRoute({
      deprecated: false,
      operationId: 'Recipe_AutoComplete',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
          },
          description: 'OK',
        },
      },
      summary:
        'Given a query, return recipe titles starting with query. Query must be at least 3 chars in length.',
      tags: ['Recipe'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          query: Type.String(),
          limit: Type.Optional(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipe/autocomplete/all',
    describeRoute({
      deprecated: false,
      operationId: 'Recipe_AutoCompleteAllRecipes',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(BigOvenModelRecipeInfoTinySchema))),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(BigOvenModelRecipeInfoTinySchema))),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(BigOvenModelRecipeInfoTinySchema))),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(BigOvenModelRecipeInfoTinySchema))),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Automatics the complete all recipes.',
      tags: ['Recipe'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          query: Type.String(),
          limit: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipe/autocomplete/mine',
    describeRoute({
      deprecated: false,
      operationId: 'Recipe_AutoCompleteMyRecipes',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(BigOvenModelRecipeInfoTinySchema))),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(BigOvenModelRecipeInfoTinySchema))),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(BigOvenModelRecipeInfoTinySchema))),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(BigOvenModelRecipeInfoTinySchema))),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Automatics the complete my recipes.',
      tags: ['Recipe'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          query: Type.String(),
          limit: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipe/categories',
    describeRoute({
      deprecated: false,
      operationId: 'Recipe_Categories',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(BigOvenModelRecipeCategorySchema))),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(BigOvenModelRecipeCategorySchema))),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(BigOvenModelRecipeCategorySchema))),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(BigOvenModelRecipeCategorySchema))),
            },
          },
          description: 'OK',
        },
      },
      summary:
        'Get a list of recipe categories (the ID field can be used for include_cat in search parameters)',
      tags: ['Recipe'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipe/get/active/recipe',
    describeRoute({
      deprecated: false,
      operationId: 'Recipe_GetActiveRecipe',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BigOvenResultSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(BigOvenResultSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(BigOvenResultSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(BigOvenResultSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Returns last active recipe for the user',
      tags: ['Recipe'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ userName: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/recipe/get/saved/step',
    describeRoute({
      deprecated: false,
      operationId: 'Recipe_GetStep',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets recipe single step as text',
      tags: ['Recipe'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          userName: Type.String(),
          recipeId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          stepId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/recipe/get/step/number',
    describeRoute({
      deprecated: false,
      operationId: 'Recipe_GetStepNumber',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(API2ResultSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(API2ResultSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(API2ResultSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(API2ResultSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Returns stored step number and number of steps in recipe',
      tags: ['Recipe'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          userName: Type.String(),
          recipeId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipe/photos/pending',
    describeRoute({
      deprecated: false,
      operationId: 'Images_GetPendingByUser',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(API2ControllersWebAPIImagesControllerRecipePhotosResponseSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(API2ControllersWebAPIImagesControllerRecipePhotosResponseSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(API2ControllersWebAPIImagesControllerRecipePhotosResponseSchema),
              ),
            },
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(API2ControllersWebAPIImagesControllerRecipePhotosResponseSchema),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the pending by user.',
      tags: ['Images'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/recipe/post/step',
    describeRoute({
      deprecated: false,
      operationId: 'Recipe_GetSteps',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BigOvenResultSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(BigOvenResultSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(BigOvenResultSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(BigOvenResultSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Stores recipe step number and returns saved step data',
      tags: ['Recipe'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          userName: Type.String(),
          recipeId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          stepId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/recipe/review/replies/:replyId',
    describeRoute({
      deprecated: false,
      operationId: 'Review_PutReply',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BigOvenModelAPIReplySchema)),
            },
            'application/xml': { schema: resolver(toStandardSchemaV1(BigOvenModelAPIReplySchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(BigOvenModelAPIReplySchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(BigOvenModelAPIReplySchema)) },
          },
          description: 'OK',
        },
      },
      summary:
        'Update (PUT) a reply to a given review. Authenticated user must be the original one that posted the reply.',
      tags: ['Review'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ replyId: Type.String() }))),
    validator('json', toStandardSchemaV1(API2ControllersWebAPIReviewControllerPostReplyReqSchema)),
    validator('form', toStandardSchemaV1(API2ControllersWebAPIReviewControllerPostReplyReqSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/recipe/review/replies/:replyId',
    describeRoute({
      deprecated: false,
      operationId: 'Review_DeleteReply',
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
        'DELETE a reply to a given review. Authenticated user must be the one who originally posted the reply.',
      tags: ['Review'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ replyId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipe/review/:reviewId',
    describeRoute({
      deprecated: false,
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BigOvenModelAPIReviewSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(BigOvenModelAPIReviewSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(BigOvenModelAPIReviewSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(BigOvenModelAPIReviewSchema)) },
          },
          description: 'OK',
        },
      },
      summary:
        'Get a given review by string-style ID. This will return a payload with FeaturedReply, ReplyCount.\r\n            Recommended display is to list top-level reviews with one featured reply underneath. \r\n            Currently, the FeaturedReply is the most recent one for that rating.',
      tags: ['Review'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ reviewId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/recipe/review/:reviewId',
    describeRoute({
      deprecated: false,
      operationId: 'Review_Put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BigOvenModelAPIReviewSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(BigOvenModelAPIReviewSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(BigOvenModelAPIReviewSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(BigOvenModelAPIReviewSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Update a given top-level review.',
      tags: ['Review'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ reviewId: Type.String() }))),
    validator('json', toStandardSchemaV1(API2ControllersWebAPIReviewControllerReviewRequestSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            ActiveMinutes: Type.Optional(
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
            Comment: Type.Optional(Type.String({ description: 'The notes' })),
            MakeAgain: Type.Optional(Type.String({ description: '"yes" or "no"' })),
            StarRating: Type.Optional(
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
            TotalMinutes: Type.Optional(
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
          },
          { description: 'Payload for reviews' },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipe/review/:reviewId/replies',
    describeRoute({
      deprecated: false,
      operationId: 'Review_GetReplies',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(BigOvenModelAPIReplySchema))),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(BigOvenModelAPIReplySchema))),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(BigOvenModelAPIReplySchema))),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(BigOvenModelAPIReplySchema))),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get a paged list of replies for a given review.',
      tags: ['Review'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ reviewId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pg: Type.Optional(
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
          rpp: Type.Optional(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/recipe/review/:reviewId/replies',
    describeRoute({
      deprecated: false,
      operationId: 'Review_PostReply',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BigOvenModelAPIReplySchema)),
            },
            'application/xml': { schema: resolver(toStandardSchemaV1(BigOvenModelAPIReplySchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(BigOvenModelAPIReplySchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(BigOvenModelAPIReplySchema)) },
          },
          description: 'OK',
        },
      },
      summary:
        'POST a reply to a given review. The date will be set by server. Note that replies no longer have star ratings, only top-level reviews do.',
      tags: ['Review'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ reviewId: Type.String() }))),
    validator('json', toStandardSchemaV1(API2ControllersWebAPIReviewControllerPostReplyReqSchema)),
    validator('form', toStandardSchemaV1(API2ControllersWebAPIReviewControllerPostReplyReqSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/recipe/scan',
    describeRoute({
      deprecated: false,
      operationId: 'Recipe_Scan',
      responses: {
        '401': { description: 'Not authorized' },
        '402': { description: 'Payment required (not enough credits)' },
        '415': { description: 'Bad media type (bad JPG)' },
        '500': {
          description:
            'General error on initiating RecipeScan task; please try again or contact us at support[at]bigoven.com',
        },
      },
      summary:
        'POST an image as a new RecipeScan request\r\n                1)  Fetch the filename -- DONE\r\n                2)  Copy it to the pics/scan folder - ENSURE NO NAMING COLLISIONS -- DONE\r\n                3)  Create 120 thumbnail size  in pics/scan/120 -- DONE\r\n                4)  Insert the CloudTasks record\r\n                5)  Create the HIT\r\n                6)  Update the CloudTasks record with the HIT ID\r\n                7)  Email the requesing user\r\n                8)  Call out to www.bigoven.com to fetch the image and re-create the thumbnail',
      tags: ['Recipe'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          test: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          devicetype: Type.Optional(Type.String()),
          lat: Type.Optional(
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
          lng: Type.Optional(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipe/steps/:id',
    describeRoute({
      deprecated: false,
      operationId: 'Recipe_GetRecipeWithSteps',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BigOvenModelAPI2RecipeSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(BigOvenModelAPI2RecipeSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(BigOvenModelAPI2RecipeSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(BigOvenModelAPI2RecipeSchema)) },
          },
          description: 'OK',
        },
      },
      summary:
        'Return full Recipe detail with steps. Returns 403 if the recipe is owned by someone else.',
      tags: ['Recipe'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          prefetch: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipe/:id',
    describeRoute({
      deprecated: false,
      operationId: 'Recipe_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BigOvenModelAPI2RecipeSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(BigOvenModelAPI2RecipeSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(BigOvenModelAPI2RecipeSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(BigOvenModelAPI2RecipeSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Return full Recipe detail. Returns 403 if the recipe is owned by someone else.',
      tags: ['Recipe'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          prefetch: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/recipe/:id',
    describeRoute({
      deprecated: false,
      operationId: 'Recipe_Delete',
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
      summary: 'Delete a Recipe (you must be authenticated as an owner of the recipe)',
      tags: ['Recipe'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipe/:id/zap',
    describeRoute({
      deprecated: false,
      operationId: 'Recipe_ZapRecipe',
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
      summary: 'Zaps the recipe.',
      tags: ['Recipe'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/recipe/:recipeId/feedback',
    describeRoute({
      deprecated: false,
      operationId: 'Recipe_Feedback',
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
      summary: 'Feedback on a Recipe -- for internal BigOven editors',
      tags: ['Recipe'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          recipeId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(API2ModelsRecipesFeedbackDTOSchema)),
    validator('form', toStandardSchemaV1(API2ModelsRecipesFeedbackDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/recipe/:recipeId/image',
    describeRoute({
      deprecated: false,
      operationId: 'Images_UploadRecipeImage',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SystemObjectSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(SystemObjectSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(SystemObjectSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(SystemObjectSchema)) },
          },
          description: 'Success',
        },
        '400': { description: 'if bad request (e.g., missing parameters)' },
        '401': { description: 'if the user is unknown' },
        '415': { description: 'if unsupported media type (e.g., bad JPG)' },
      },
      summary:
        'POST: /recipe/{recipeId}/image?lat=42&amp;lng=21&amp;caption=this%20is%20my%20caption\r\n             \r\n             Note that caption, lng and lat are all optional, but must go on the request URI as params because this endpoint\r\n             needs a multipart/mime content header and will not parse JSON in the body along with it.\r\n            \r\n             Testing with Postman (validated 11/20/2015):\r\n             1) Remove the Content-Type header; add authentication information\r\n             2) On the request, click Body and choose "form-data", then add a line item with "key" column set to "file" and on the right,\r\n             change the type of the input from Text to File.  Browse and choose a JPG.',
      tags: ['Images'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ recipeId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          caption: Type.Optional(Type.String()),
          lat: Type.Optional(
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
          lng: Type.Optional(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipe/:recipeId/images',
    describeRoute({
      deprecated: false,
      operationId: 'Images_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(BigOvenModelAPIImageSchema))),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(BigOvenModelAPIImageSchema))),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(BigOvenModelAPIImageSchema))),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(BigOvenModelAPIImageSchema))),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get all the images for a recipe. DEPRECATED. Please use /recipe/{recipeId}/photos.',
      tags: ['Images'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          recipeId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/recipe/:recipeId/note',
    describeRoute({
      deprecated: false,
      operationId: 'Note_Post',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BigOvenModelAPI2RecipeNoteSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(BigOvenModelAPI2RecipeNoteSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(BigOvenModelAPI2RecipeNoteSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(BigOvenModelAPI2RecipeNoteSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'HTTP POST a new note into the system.',
      tags: ['Note'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          recipeId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(API2ControllersWebAPINoteControllerNoteRequestSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            CreationDate: Type.Optional(
              Type.String({ format: 'date-time', description: 'Gets or sets the creation date.' }),
            ),
            Date: Type.Optional(
              Type.String({ format: 'date-time', description: 'Gets or sets the date.' }),
            ),
            DateDT: Type.Optional(Type.String({ description: 'Gets or sets the date dt.' })),
            GUID: Type.Optional(
              Type.String({ description: 'Gets or sets the unique identifier.' }),
            ),
            ID: Type.Optional(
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
            Notes: Type.Optional(Type.String({ description: 'Gets or sets the notes.' })),
            People: Type.Optional(Type.String({ description: 'Gets or sets the people.' })),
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
            Variations: Type.Optional(Type.String({ description: 'Gets or sets the variations.' })),
          },
          { description: '' },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipe/:recipeId/note/:noteId',
    describeRoute({
      deprecated: false,
      operationId: 'Note_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BigOvenModelAPIRecipeNoteSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(BigOvenModelAPIRecipeNoteSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(BigOvenModelAPIRecipeNoteSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(BigOvenModelAPIRecipeNoteSchema)) },
          },
          description: 'OK',
        },
      },
      summary:
        "Get a given note. Make sure you're passing authentication information in the header for the user who owns the note.",
      tags: ['Note'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          recipeId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          noteId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/recipe/:recipeId/note/:noteId',
    describeRoute({
      deprecated: false,
      operationId: 'Note_Put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BigOvenModelAPIRecipeNoteSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(BigOvenModelAPIRecipeNoteSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(BigOvenModelAPIRecipeNoteSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(BigOvenModelAPIRecipeNoteSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'HTTP PUT (update) a Recipe note (RecipeNote).',
      tags: ['Note'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          recipeId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          noteId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(API2ControllersWebAPINoteControllerNoteRequestSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            CreationDate: Type.Optional(
              Type.String({ format: 'date-time', description: 'Gets or sets the creation date.' }),
            ),
            Date: Type.Optional(
              Type.String({ format: 'date-time', description: 'Gets or sets the date.' }),
            ),
            DateDT: Type.Optional(Type.String({ description: 'Gets or sets the date dt.' })),
            GUID: Type.Optional(
              Type.String({ description: 'Gets or sets the unique identifier.' }),
            ),
            ID: Type.Optional(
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
            Notes: Type.Optional(Type.String({ description: 'Gets or sets the notes.' })),
            People: Type.Optional(Type.String({ description: 'Gets or sets the people.' })),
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
            Variations: Type.Optional(Type.String({ description: 'Gets or sets the variations.' })),
          },
          { description: '' },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/recipe/:recipeId/note/:noteId',
    describeRoute({
      deprecated: false,
      operationId: 'Note_Delete',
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
      summary: 'Delete a review\r\n                do a DELETE Http request of /note/{ID}',
      tags: ['Note'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          recipeId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          noteId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipe/:recipeId/notes',
    describeRoute({
      deprecated: false,
      operationId: 'Note_GetNotes',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BigOvenModelAPIRecipeNoteListSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(BigOvenModelAPIRecipeNoteListSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(BigOvenModelAPIRecipeNoteListSchema)),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(BigOvenModelAPIRecipeNoteListSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'recipe/100/notes',
      tags: ['Note'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          recipeId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pg: Type.Optional(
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
          rpp: Type.Optional(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipe/:recipeId/photos',
    describeRoute({
      deprecated: false,
      operationId: 'Images_GetRecipePhotos',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(API2ControllersWebAPIImagesControllerRecipePhotosResponseSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(API2ControllersWebAPIImagesControllerRecipePhotosResponseSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(API2ControllersWebAPIImagesControllerRecipePhotosResponseSchema),
              ),
            },
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(API2ControllersWebAPIImagesControllerRecipePhotosResponseSchema),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get all the photos for a recipe',
      tags: ['Images'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          recipeId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pg: Type.Optional(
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
          rpp: Type.Optional(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipe/:recipeId/related',
    describeRoute({
      deprecated: false,
      operationId: 'Recipe_Related',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BigOvenModelAPI2RecipeSearchResultSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(BigOvenModelAPI2RecipeSearchResultSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(BigOvenModelAPI2RecipeSearchResultSchema)),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(BigOvenModelAPI2RecipeSearchResultSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get recipes related to the given recipeId',
      tags: ['Recipe'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          recipeId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pg: Type.Optional(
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
          rpp: Type.Optional(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipe/:recipeId/review',
    describeRoute({
      deprecated: false,
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BigOvenModelAPIReviewSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(BigOvenModelAPIReviewSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(BigOvenModelAPIReviewSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(BigOvenModelAPIReviewSchema)) },
          },
          description: 'OK',
        },
      },
      summary:
        'Get *my* review for the recipe {recipeId}, where "me" is determined by standard authentication headers',
      tags: ['Review'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          recipeId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/recipe/:recipeId/review',
    describeRoute({
      deprecated: false,
      operationId: 'Review_Post',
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
        'Add a new review. Only one review can be provided per {userId, recipeId} pair. Otherwise your review will be updated.',
      tags: ['Review'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          recipeId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(API2ControllersWebAPIReviewControllerReviewRequestSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            ActiveMinutes: Type.Optional(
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
            Comment: Type.Optional(Type.String({ description: 'The notes' })),
            MakeAgain: Type.Optional(Type.String({ description: '"yes" or "no"' })),
            StarRating: Type.Optional(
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
            TotalMinutes: Type.Optional(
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
          },
          { description: 'Payload for reviews' },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipe/:recipeId/review/:reviewId',
    describeRoute({
      deprecated: false,
      operationId: 'Review_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BigOvenModelAPIReviewSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(BigOvenModelAPIReviewSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(BigOvenModelAPIReviewSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(BigOvenModelAPIReviewSchema)) },
          },
          description: 'OK',
        },
      },
      summary:
        'Get a given review - DEPRECATED. See recipe/review/{reviewId} for the current usage.\r\n            Beginning in January 2017, BigOven moded from an integer-based ID system to a GUID-style string-based ID system for reviews and replies.\r\n            We are also supporting more of a "Google Play" style model for Reviews and Replies. That is, there are top-level Reviews and then\r\n            an unlimited list of replies (which do not carry star ratings) underneath existing reviews. Also, a given user can only have one review \r\n            per recipe. Existing legacy endpoints will continue to work, but we strongly recommend you migrate to using the newer endpoints listed\r\n            which do NOT carry the "DEPRECATED" flag.',
      tags: ['Review'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          reviewId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          recipeId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/recipe/:recipeId/review/:reviewId',
    describeRoute({
      deprecated: false,
      operationId: 'Review_PutLegacy',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BigOvenModelAPIReviewSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(BigOvenModelAPIReviewSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(BigOvenModelAPIReviewSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(BigOvenModelAPIReviewSchema)) },
          },
          description: 'OK',
        },
      },
      summary:
        'HTTP PUT (update) a recipe review. DEPRECATED. Please see recipe/review/{reviewId} PUT for the new endpoint.\r\n            We are moving to a string-based primary key system, no longer integers, for reviews and replies.',
      tags: ['Review'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          reviewId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          recipeId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(API2ControllersWebAPIReviewControllerReviewRequestLegacySchema),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            ActiveMinutes: Type.Optional(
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
            Comment: Type.Optional(Type.String()),
            GUID: Type.Optional(Type.String()),
            MakeAgain: Type.Optional(Type.String()),
            ParentID: Type.Optional(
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
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            TotalMinutes: Type.Optional(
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
          },
          {
            description:
              'Legacy -- This object here is deprecated. Please use the new "ReviewRequest" structure for all future development',
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/recipe/:recipeId/review/:reviewId',
    describeRoute({
      deprecated: false,
      operationId: 'Review_Delete',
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
        'DEPRECATED! - Deletes a review by recipeId and reviewId. Please use recipe/review/{reviewId} instead.',
      tags: ['Review'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          recipeId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          reviewId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipe/:recipeId/reviews',
    describeRoute({
      deprecated: false,
      operationId: 'Review_GetReviews',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(BigOvenModelAPIReviewSchema))),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(BigOvenModelAPIReviewSchema))),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(BigOvenModelAPIReviewSchema))),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(BigOvenModelAPIReviewSchema))),
            },
          },
          description: 'OK',
        },
      },
      summary:
        'Get paged list of reviews for a recipe. Each review will have at most one FeaturedReply, as well as a ReplyCount.',
      tags: ['Review'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          recipeId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pg: Type.Optional(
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
          rpp: Type.Optional(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipe/:recipeId/scans',
    describeRoute({
      deprecated: false,
      operationId: 'Images_GetScanImages',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(BigOvenModelAPIImageSchema))),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(BigOvenModelAPIImageSchema))),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(BigOvenModelAPIImageSchema))),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(BigOvenModelAPIImageSchema))),
            },
          },
          description: 'OK',
        },
      },
      summary:
        'Gets a list of RecipeScan images for the recipe. There will be at most 3 per recipe.',
      tags: ['Images'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          recipeId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
