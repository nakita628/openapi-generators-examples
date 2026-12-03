import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  NHArtworkSchema,
  NHBugSchema,
  NHClothingSchema,
  NHEventSchema,
  NHFishSchema,
  NHFossilGroupSchema,
  NHFossilGroupWithIndividualFossilsNoMatchedSchema,
  NHFossilGroupWithIndividualFossilsSchema,
  NHFurnitureSchema,
  NHIndividualFossilSchema,
  NHInteriorSchema,
  NHItemSchema,
  NHPhotoSchema,
  NHRecipeSchema,
  NHSeaCreatureSchema,
  NHToolSchema,
} from '../components'

const t = initTRPC.create()

export const nhRouter = t.router({
  getNhArt: t.procedure
    .input(
      type({ 'hasfake?': 'string', 'excludedetails?': 'string', 'thumbsize?': 'number.integer' }),
    )
    .output(type(NHArtworkSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhArtArtwork: t.procedure
    .input(type({ artwork: 'string', 'thumbsize?': 'number.integer' }))
    .output(NHArtworkSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhBugs: t.procedure
    .input(
      type({ 'month?': 'string', 'excludedetails?': 'string', 'thumbsize?': 'number.integer' }),
    )
    .output(type(NHBugSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhBugsBug: t.procedure
    .input(type({ bug: 'string', 'thumbsize?': 'number.integer' }))
    .output(NHBugSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhClothing: t.procedure
    .input(
      type({
        'category?':
          "'Tops' | 'Bottoms' | 'Dress-up' | 'Headwear' | 'Accessories' | 'Socks' | 'Shoes' | 'Bags' | 'Umbrellas'",
        'color?': type(
          "'Aqua' | 'Beige' | 'Black' | 'Blue' | 'Brown' | 'Colorful' | 'Gray' | 'Green' | 'Orange' | 'Pink' | 'Purple' | 'Red' | 'White' | 'Yellow'",
        ).array(),
        'style?': type("'Active' | 'Cool' | 'Cute' | 'Elegant' | 'Gorgeous' | 'Simple'").array(),
        'labeltheme?':
          "'Comfy' | 'Everyday' | 'Fairy tale' | 'Formal' | 'Goth' | 'Outdoorsy' | 'Party' | 'Sporty' | 'Theatrical' | 'Vacation' | 'Work'",
        'excludedetails?': 'string',
      }),
    )
    .output(type(NHClothingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhClothingClothing: t.procedure
    .input(type({ clothing: 'string', 'thumbsize?': 'number.integer' }))
    .output(NHClothingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhEvents: t.procedure
    .input(
      type({ 'date?': 'string', 'year?': 'string', 'month?': 'string', 'day?': 'number.integer' }),
    )
    .output(type(NHEventSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhFish: t.procedure
    .input(
      type({ 'month?': 'string', 'excludedetails?': 'string', 'thumbsize?': 'number.integer' }),
    )
    .output(type(NHFishSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhFishFish: t.procedure
    .input(type({ fish: 'string', 'thumbsize?': 'number.integer' }))
    .output(NHFishSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhFossilsAll: t.procedure
    .input(type({ 'thumbsize?': 'number.integer' }))
    .output(type(NHFossilGroupWithIndividualFossilsNoMatchedSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhFossilsAllFossil: t.procedure
    .input(type({ fossil: 'string', 'thumbsize?': 'number.integer' }))
    .output(NHFossilGroupWithIndividualFossilsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhFossilsGroups: t.procedure
    .input(type({ 'thumbsize?': 'number.integer' }))
    .output(type(NHFossilGroupSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhFossilsGroupsFossilGroup: t.procedure
    .input(type({ fossil_group: 'string', 'thumbsize?': 'number.integer' }))
    .output(NHFossilGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhFossilsIndividuals: t.procedure
    .input(type({ 'thumbsize?': 'number.integer' }))
    .output(type(NHIndividualFossilSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhFossilsIndividualsFossil: t.procedure
    .input(type({ fossil: 'string', 'thumbsize?': 'number.integer' }))
    .output(NHIndividualFossilSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhFurniture: t.procedure
    .input(
      type({
        'category?': "'Housewares' | 'Miscellaneous' | 'Wall-mounted'",
        'color?': type(
          "'Aqua' | 'Beige' | 'Black' | 'Blue' | 'Brown' | 'Colorful' | 'Gray' | 'Green' | 'Orange' | 'Pink' | 'Purple' | 'Red' | 'White' | 'Yellow'",
        ).array(),
        'excludedetails?': 'string',
      }),
    )
    .output(type(NHFurnitureSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhFurnitureFurniture: t.procedure
    .input(type({ furniture: 'string', 'thumbsize?': 'number.integer' }))
    .output(NHFurnitureSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhInterior: t.procedure
    .input(
      type({
        'color?': type(
          "'Aqua' | 'Beige' | 'Black' | 'Blue' | 'Brown' | 'Colorful' | 'Gray' | 'Green' | 'Orange' | 'Pink' | 'Purple' | 'Red' | 'White' | 'Yellow'",
        ).array(),
        'excludedetails?': 'string',
      }),
    )
    .output(type(NHInteriorSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhInteriorItem: t.procedure
    .input(
      type({
        item: 'string',
        'color?': type(
          "'Aqua' | 'Beige' | 'Black' | 'Blue' | 'Brown' | 'Colorful' | 'Gray' | 'Green' | 'Orange' | 'Pink' | 'Purple' | 'Red' | 'White' | 'Yellow'",
        ).array(),
        'thumbsize?': 'number.integer',
      }),
    )
    .output(NHInteriorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhItems: t.procedure
    .input(type({ 'excludedetails?': 'string' }))
    .output(type(NHItemSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhItemsItem: t.procedure
    .input(type({ item: 'string', 'thumbsize?': 'number.integer' }))
    .output(NHItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhPhotos: t.procedure
    .input(type({ 'excludedetails?': 'string' }))
    .output(type(NHPhotoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhPhotosItem: t.procedure
    .input(type({ item: 'string', 'thumbsize?': 'number.integer' }))
    .output(NHPhotoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhRecipes: t.procedure
    .input(
      type({ 'material?': 'string', 'excludedetails?': 'string', 'thumbsize?': 'number.integer' }),
    )
    .output(type(NHRecipeSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhRecipesItem: t.procedure
    .input(type({ item: 'string', 'thumbsize?': 'number.integer' }))
    .output(NHRecipeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhSea: t.procedure
    .input(
      type({ 'month?': 'string', 'excludedetails?': 'string', 'thumbsize?': 'number.integer' }),
    )
    .output(type(NHSeaCreatureSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhSeaSeaCreature: t.procedure
    .input(type({ sea_creature: 'string', 'thumbsize?': 'number.integer' }))
    .output(NHSeaCreatureSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhTools: t.procedure
    .input(type({ 'excludedetails?': 'string' }))
    .output(type(NHToolSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNhToolsTool: t.procedure
    .input(type({ tool: 'string', 'thumbsize?': 'number.integer' }))
    .output(NHToolSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
