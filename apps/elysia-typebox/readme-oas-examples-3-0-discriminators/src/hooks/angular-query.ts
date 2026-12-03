import { injectMutation, mutationOptions } from '@tanstack/angular-query'
import type { CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getDiscriminatorWithMappingKey() {
  return ['discriminator-with-mapping'] as const
}

export function getDiscriminatorWithNoMappingKey() {
  return ['discriminator-with-no-mapping'] as const
}

export function getEmbeddedDiscriminatorKey() {
  return ['embedded-discriminator'] as const
}

export function getImproperDiscriminatorPlacementKey() {
  return ['improper-discriminator-placement'] as const
}

export function getMappingOfSchemaNamesKey() {
  return ['mapping-of-schema-names'] as const
}

export function getMappingWithDuplicateSchemasKey() {
  return ['mapping-with-duplicate-schemas'] as const
}

export function getNestedOneOfObjectWithNestedOneOfKey() {
  return ['nested-one-of-object-with-nested-one-of'] as const
}

export function getOneofAllofTopLevelDiscKey() {
  return ['oneof-allof-top-level-disc'] as const
}

export function getPotentiallyUndefinedFormDataKey() {
  return ['potentially-undefined-formData'] as const
}

export function getRedoclyFlavoredDiscriminatorKey() {
  return ['redocly-flavored-discriminator'] as const
}

export function getPatchDiscriminatorWithMappingMutationKey() {
  return ['discriminator-with-mapping', '/discriminator-with-mapping', 'PATCH'] as const
}

export function getPatchDiscriminatorWithMappingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['discriminator-with-mapping']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['discriminator-with-mapping']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['discriminator-with-mapping']['patch']>[0]
      options?: Parameters<(typeof client)['discriminator-with-mapping']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDiscriminatorWithMappingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['discriminator-with-mapping'].patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchDiscriminatorWithMapping<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['discriminator-with-mapping']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['discriminator-with-mapping']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['discriminator-with-mapping']['patch']>[0]
          options?: Parameters<(typeof client)['discriminator-with-mapping']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchDiscriminatorWithMappingMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPatchDiscriminatorWithNoMappingMutationKey() {
  return ['discriminator-with-no-mapping', '/discriminator-with-no-mapping', 'PATCH'] as const
}

export function getPatchDiscriminatorWithNoMappingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['discriminator-with-no-mapping']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['discriminator-with-no-mapping']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['discriminator-with-no-mapping']['patch']>[0]
      options?: Parameters<(typeof client)['discriminator-with-no-mapping']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDiscriminatorWithNoMappingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['discriminator-with-no-mapping'].patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchDiscriminatorWithNoMapping<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['discriminator-with-no-mapping']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['discriminator-with-no-mapping']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['discriminator-with-no-mapping']['patch']>[0]
          options?: Parameters<(typeof client)['discriminator-with-no-mapping']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchDiscriminatorWithNoMappingMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPatchEmbeddedDiscriminatorMutationKey() {
  return ['embedded-discriminator', '/embedded-discriminator', 'PATCH'] as const
}

export function getPatchEmbeddedDiscriminatorMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['embedded-discriminator']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['embedded-discriminator']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['embedded-discriminator']['patch']>[0]
      options?: Parameters<(typeof client)['embedded-discriminator']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchEmbeddedDiscriminatorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['embedded-discriminator'].patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchEmbeddedDiscriminator<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['embedded-discriminator']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['embedded-discriminator']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['embedded-discriminator']['patch']>[0]
          options?: Parameters<(typeof client)['embedded-discriminator']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchEmbeddedDiscriminatorMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPatchOneofAllofTopLevelDiscMutationKey() {
  return ['oneof-allof-top-level-disc', '/oneof-allof-top-level-disc', 'PATCH'] as const
}

export function getPatchOneofAllofTopLevelDiscMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['oneof-allof-top-level-disc']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['oneof-allof-top-level-disc']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['oneof-allof-top-level-disc']['patch']>[0]
      options?: Parameters<(typeof client)['oneof-allof-top-level-disc']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchOneofAllofTopLevelDiscMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['oneof-allof-top-level-disc'].patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchOneofAllofTopLevelDisc<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['oneof-allof-top-level-disc']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['oneof-allof-top-level-disc']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['oneof-allof-top-level-disc']['patch']>[0]
          options?: Parameters<(typeof client)['oneof-allof-top-level-disc']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchOneofAllofTopLevelDiscMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPatchNestedOneOfObjectWithNestedOneOfMutationKey() {
  return [
    'nested-one-of-object-with-nested-one-of',
    '/nested-one-of-object-with-nested-one-of',
    'PATCH',
  ] as const
}

export function getPatchNestedOneOfObjectWithNestedOneOfMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['nested-one-of-object-with-nested-one-of']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['nested-one-of-object-with-nested-one-of']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['nested-one-of-object-with-nested-one-of']['patch']>[0]
      options?: Parameters<(typeof client)['nested-one-of-object-with-nested-one-of']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchNestedOneOfObjectWithNestedOneOfMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['nested-one-of-object-with-nested-one-of'].patch(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPatchNestedOneOfObjectWithNestedOneOf<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['nested-one-of-object-with-nested-one-of']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['nested-one-of-object-with-nested-one-of']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['nested-one-of-object-with-nested-one-of']['patch']>[0]
          options?: Parameters<
            (typeof client)['nested-one-of-object-with-nested-one-of']['patch']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchNestedOneOfObjectWithNestedOneOfMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPatchMappingWithDuplicateSchemasMutationKey() {
  return ['mapping-with-duplicate-schemas', '/mapping-with-duplicate-schemas', 'PATCH'] as const
}

export function getPatchMappingWithDuplicateSchemasMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['mapping-with-duplicate-schemas']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['mapping-with-duplicate-schemas']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['mapping-with-duplicate-schemas']['patch']>[0]
      options?: Parameters<(typeof client)['mapping-with-duplicate-schemas']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMappingWithDuplicateSchemasMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['mapping-with-duplicate-schemas'].patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchMappingWithDuplicateSchemas<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['mapping-with-duplicate-schemas']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['mapping-with-duplicate-schemas']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['mapping-with-duplicate-schemas']['patch']>[0]
          options?: Parameters<(typeof client)['mapping-with-duplicate-schemas']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchMappingWithDuplicateSchemasMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPatchMappingOfSchemaNamesMutationKey() {
  return ['mapping-of-schema-names', '/mapping-of-schema-names', 'PATCH'] as const
}

export function getPatchMappingOfSchemaNamesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['mapping-of-schema-names']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['mapping-of-schema-names']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['mapping-of-schema-names']['patch']>[0]
      options?: Parameters<(typeof client)['mapping-of-schema-names']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMappingOfSchemaNamesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['mapping-of-schema-names'].patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchMappingOfSchemaNames<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['mapping-of-schema-names']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['mapping-of-schema-names']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['mapping-of-schema-names']['patch']>[0]
          options?: Parameters<(typeof client)['mapping-of-schema-names']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchMappingOfSchemaNamesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPatchImproperDiscriminatorPlacementMutationKey() {
  return ['improper-discriminator-placement', '/improper-discriminator-placement', 'PATCH'] as const
}

export function getPatchImproperDiscriminatorPlacementMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['improper-discriminator-placement']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['improper-discriminator-placement']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['improper-discriminator-placement']['patch']>[0]
      options?: Parameters<(typeof client)['improper-discriminator-placement']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchImproperDiscriminatorPlacementMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['improper-discriminator-placement'].patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchImproperDiscriminatorPlacement<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['improper-discriminator-placement']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['improper-discriminator-placement']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['improper-discriminator-placement']['patch']>[0]
          options?: Parameters<(typeof client)['improper-discriminator-placement']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchImproperDiscriminatorPlacementMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPatchRedoclyFlavoredDiscriminatorMutationKey() {
  return ['redocly-flavored-discriminator', '/redocly-flavored-discriminator', 'PATCH'] as const
}

export function getPatchRedoclyFlavoredDiscriminatorMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['redocly-flavored-discriminator']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['redocly-flavored-discriminator']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['redocly-flavored-discriminator']['patch']>[0]
      options?: Parameters<(typeof client)['redocly-flavored-discriminator']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchRedoclyFlavoredDiscriminatorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['redocly-flavored-discriminator'].patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchRedoclyFlavoredDiscriminator<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['redocly-flavored-discriminator']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['redocly-flavored-discriminator']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['redocly-flavored-discriminator']['patch']>[0]
          options?: Parameters<(typeof client)['redocly-flavored-discriminator']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchRedoclyFlavoredDiscriminatorMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostPotentiallyUndefinedFormDataMutationKey() {
  return ['potentially-undefined-formData', '/potentially-undefined-formData', 'POST'] as const
}

export function getPostPotentiallyUndefinedFormDataMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['potentially-undefined-formData']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['potentially-undefined-formData']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['potentially-undefined-formData']['post']>[0]
      options?: Parameters<(typeof client)['potentially-undefined-formData']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPotentiallyUndefinedFormDataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['potentially-undefined-formData'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostPotentiallyUndefinedFormData<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['potentially-undefined-formData']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['potentially-undefined-formData']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['potentially-undefined-formData']['post']>[0]
          options?: Parameters<(typeof client)['potentially-undefined-formData']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPotentiallyUndefinedFormDataMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
